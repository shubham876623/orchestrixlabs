import { useEffect, useId, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { FiMessageSquare, FiX, FiArrowUp, FiCheck, FiPhone, FiCopy } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import api from '../lib/axios'
import { SITE, PHONE_HREF, whatsappUrl } from '../lib/site'
import { EMAIL_RE, phoneError } from '../lib/validation'
import { ANALYTICS_CONSENT_EVENT, hasAnalyticsConsentDecision } from '../lib/analyticsConsent'

/**
 * Website assistant. Answers questions through /api/chat/ (grounded in the backend's
 * chat_knowledge.md) and hands visitors to the team through /api/chat/lead/
 * (name, email, phone + transcript, emailed and saved in the leads dashboard).
 * If the assistant is unavailable (no API key, outage) the lead form takes over.
 */
const GREETING =
  'Ask about our services, past projects, timelines or how a project runs. I can also pass your details to the team.'
const SUGGESTIONS = ['What do you build?', 'How long does a voice agent take?', 'Do you have a similar project?']
const MAX_INPUT = 1000

function clock() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })
}

/** Turn orchestrixlabs.com/portfolio/<slug> mentions into in-app links; everything else stays text. */
function Linkified({ text }) {
  const parts = text.split(/((?:https?:\/\/)?orchestrixlabs\.com(?:\/[a-z0-9\-/]*)?)/gi)
  return parts.map((part, i) => {
    const m = /orchestrixlabs\.com(\/[a-z0-9\-/]*)?/i.exec(part)
    if (!m) return <span key={i}>{part}</span>
    const path = (m[1] || '/').replace(/\/$/, '') || '/'
    return (
      <Link key={i} to={path} className="font-medium text-cyan-hover underline underline-offset-2">
        orchestrixlabs.com{path === '/' ? '' : path}
      </Link>
    )
  })
}

function LeadForm({ transcript, onDone }) {
  const uid = useId()
  const [form, setForm] = useState({ name: '', email: '', phone: '', need: '', website: '' })
  const [errors, setErrors] = useState({})
  const [state, setState] = useState('idle') // idle | sending | failed

  const update = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
    if (errors[name]) setErrors((x) => ({ ...x, [name]: '' }))
  }

  const submit = async (e) => {
    e.preventDefault()
    const found = {}
    if (form.name.trim().length < 2) found.name = 'Enter your name.'
    if (!EMAIL_RE.test(form.email.trim())) found.email = 'Enter a valid email.'
    const phone = phoneError(form.phone, { required: true })
    if (phone) found.phone = phone
    if (Object.keys(found).length) {
      setErrors(found)
      document.getElementById(`${uid}-${Object.keys(found)[0]}`)?.focus()
      return
    }
    setState('sending')
    try {
      await api.post('/api/chat/lead/', {
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        need: form.need.trim(),
        transcript: transcript.map(({ role, content }) => ({ role, content })),
        website: form.website,
      })
      onDone(form.name.trim().split(/\s+/)[0])
    } catch (err) {
      const data = err?.response?.data
      if (err?.response?.status === 400 && data && typeof data === 'object') {
        const mapped = {}
        for (const [k, v] of Object.entries(data)) mapped[k] = Array.isArray(v) ? v[0] : String(v)
        setErrors(mapped)
        setState('idle')
      } else {
        setState('failed')
      }
    }
  }

  const input =
    'block w-full rounded-lg border bg-paper-elevated px-3 py-2 text-sm text-navy-primary placeholder:text-navy-disabled ' +
    'focus:outline-none focus:ring-2 focus:ring-cyan-accent/30 focus:border-cyan-accent'
  const field = (name, label, props = {}) => (
    <div>
      <label htmlFor={`${uid}-${name}`} className="block text-xs font-medium text-navy-secondary">{label}</label>
      <input
        id={`${uid}-${name}`} name={name} value={form[name]} onChange={update}
        aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `${uid}-${name}-error` : undefined}
        className={`${input} mt-1 ${errors[name] ? 'border-status-error' : 'border-border-strong'}`}
        {...props}
      />
      {errors[name] && <p id={`${uid}-${name}-error`} className="mt-1 text-xs text-status-error">{errors[name]}</p>}
    </div>
  )

  return (
    <form onSubmit={submit} noValidate className="space-y-3 rounded-xl border border-border bg-paper-subtle p-4" data-clarity-mask="true">
      <p className="text-sm font-medium text-navy-primary">Leave your details and the team replies within {SITE.responseTime}</p>
      {field('name', 'Name', { autoComplete: 'name' })}
      {field('email', 'Email', { type: 'email', autoComplete: 'email', inputMode: 'email' })}
      {field('phone', 'Phone with country code', { type: 'tel', autoComplete: 'tel', inputMode: 'tel', placeholder: '+1 555 010 0199' })}
      {field('need', 'What do you need? (optional)', { maxLength: 1000 })}
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <input name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={update} />
      </div>
      {state === 'failed' && (
        <p role="alert" className="text-xs text-status-error">
          Not sent. Try again or email <a href={`mailto:${SITE.email}`} className="underline">{SITE.email}</a>
        </p>
      )}
      <button type="submit" disabled={state === 'sending'} className="btn-primary w-full py-2 text-sm">
        {state === 'sending' ? 'Sending' : 'Send to the team'}
      </button>
    </form>
  )
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([])
  const [draft, setDraft] = useState('')
  const [busy, setBusy] = useState(false)
  const [showLead, setShowLead] = useState(false)
  const [sentTo, setSentTo] = useState('')
  const [greetedAt, setGreetedAt] = useState('')
  const listRef = useRef(null)
  const inputRef = useRef(null)
  const panelId = useId()
  const { pathname } = useLocation()
  const waHref = whatsappUrl(`Hi ${SITE.name}, I'm on your website (orchestrixlabs.com${pathname}) and would like to talk about a project.`)
  // Sit above the first-visit cookie bar until the visitor makes a choice. The open panel
  // always sits 0.75rem above the launcher (bottom offset + 3rem launcher + 0.75rem gap).
  const [cookieBar, setCookieBar] = useState(false)

  useEffect(() => {
    setCookieBar(!hasAnalyticsConsentDecision())
    const onDecided = () => setCookieBar(false)
    window.addEventListener(ANALYTICS_CONSENT_EVENT, onDecided)
    return () => window.removeEventListener(ANALYTICS_CONSENT_EVENT, onDecided)
  }, [])

  useEffect(() => {
    if (open && !greetedAt) setGreetedAt(clock())
    if (open) inputRef.current?.focus()
  }, [open, greetedAt])

  useEffect(() => {
    const el = listRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [messages, showLead, busy, sentTo])

  // Phone card: shows the number (desktop browsers can't dial), with Call and Copy.
  const [phoneOpen, setPhoneOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const phoneRef = useRef(null)
  const phoneCardId = useId()

  useEffect(() => {
    if (!phoneOpen) return undefined
    const onKey = (e) => { if (e.key === 'Escape') setPhoneOpen(false) }
    const onDown = (e) => { if (!phoneRef.current?.contains(e.target)) setPhoneOpen(false) }
    window.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onDown)
    }
  }, [phoneOpen])

  const copyPhone = async () => {
    try {
      await navigator.clipboard.writeText(SITE.phoneDisplay)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch { /* clipboard blocked: the number is on screen to copy by hand */ }
  }

  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const ask = async (text) => {
    const content = text.trim().slice(0, MAX_INPUT)
    if (!content || busy) return
    const history = [...messages, { role: 'user', content, at: clock() }]
    setMessages(history)
    setDraft('')
    setBusy(true)
    try {
      const { data } = await api.post('/api/chat/', {
        messages: history.map(({ role, content: c }) => ({ role, content: c })),
      })
      setMessages((m) => [...m, { role: 'assistant', content: data.reply, at: clock() }])
      if (data.suggest_lead) setShowLead(true)
    } catch (err) {
      const limited = err?.response?.status === 429
      setMessages((m) => [...m, {
        role: 'assistant',
        content: limited
          ? 'You have sent a lot of questions in the last hour. Leave your details and the team will answer directly.'
          : "I can't answer right now. Leave your details and the team will reply directly.",
        at: clock(),
      }])
      setShowLead(true)
    } finally {
      setBusy(false)
    }
  }

  return (
    <>
      {open && (
        <section
          id={panelId}
          role="dialog"
          aria-label="Ask Orchestrix Labs"
          className={`fixed inset-x-3 z-50 flex flex-col overflow-hidden rounded-2xl border border-border bg-paper-elevated shadow-[0_8px_24px_rgba(15,23,42,0.12)] sm:inset-x-auto sm:right-5 sm:w-[24rem] ${
            cookieBar
              ? 'bottom-[12.75rem] max-h-[min(36rem,calc(100dvh-15rem))] sm:bottom-[8.75rem] sm:max-h-[min(36rem,calc(100dvh-11rem))]'
              : 'bottom-20 max-h-[min(36rem,calc(100dvh-7rem))]'
          }`}
        >
          <header className="flex items-center justify-between gap-3 border-b border-border px-4 py-3">
            <div>
              <p className="text-sm font-medium text-navy-primary">Ask Orchestrix Labs</p>
              <p className="text-xs text-navy-muted">Answers from our services and case studies</p>
            </div>
            <button
              type="button" onClick={() => setOpen(false)} aria-label="Close chat"
              className="rounded-lg p-2 text-navy-secondary hover:bg-paper-subtle hover:text-navy-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-accent"
            >
              <FiX size={18} aria-hidden="true" />
            </button>
          </header>

          <div ref={listRef} className="flex-1 space-y-4 overflow-y-auto px-4 py-4" aria-live="polite">
            <Message role="assistant" at={greetedAt} content={GREETING} />
            {messages.length === 0 && (
              <div className="flex flex-wrap gap-2">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s} type="button" onClick={() => ask(s)}
                    className="rounded-lg border border-border px-3 py-1.5 text-sm text-navy-body transition-colors hover:border-border-strong hover:bg-paper-subtle"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
            {messages.map((m, i) => <Message key={i} {...m} />)}
            {busy && <p className="font-mono text-xs text-navy-muted">Writing a reply</p>}
            {sentTo ? (
              <div className="flex items-start gap-2 rounded-xl border border-border bg-paper-subtle p-4 text-sm text-navy-body" role="status">
                <FiCheck className="mt-0.5 shrink-0 text-status-success" size={16} aria-hidden="true" />
                Thanks, {sentTo}. The team has your details and replies within {SITE.responseTime}.
              </div>
            ) : showLead && (
              <LeadForm transcript={messages} onDone={(name) => { setSentTo(name); setShowLead(false) }} />
            )}
          </div>

          <form
            onSubmit={(e) => { e.preventDefault(); ask(draft) }}
            className="border-t border-border p-3"
          >
            <div className="flex items-end gap-2">
              <label htmlFor={`${panelId}-input`} className="sr-only">Your question</label>
              <textarea
                id={`${panelId}-input`} ref={inputRef} rows={1} value={draft} maxLength={MAX_INPUT}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); ask(draft) } }}
                placeholder="Ask a question"
                className="max-h-28 min-h-[2.5rem] flex-1 resize-none rounded-lg border border-border-strong bg-paper-elevated px-3 py-2 text-sm text-navy-primary placeholder:text-navy-disabled focus:border-cyan-accent focus:outline-none focus:ring-2 focus:ring-cyan-accent/30"
              />
              <button
                type="submit" disabled={busy || !draft.trim()} aria-label="Send"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cyan-hover text-white transition-colors hover:bg-navy-primary disabled:bg-navy-disabled"
              >
                <FiArrowUp size={18} aria-hidden="true" />
              </button>
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-navy-secondary">
              {!showLead && !sentTo && (
                <button type="button" onClick={() => setShowLead(true)} className="underline underline-offset-2 hover:text-navy-primary">
                  Talk to a person instead
                </button>
              )}
              <a href={waHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 underline underline-offset-2 hover:text-navy-primary">
                <FaWhatsapp size={13} aria-hidden="true" /> WhatsApp us
              </a>
              <a href={PHONE_HREF} className="inline-flex items-center gap-1 underline underline-offset-2 hover:text-navy-primary">
                <FiPhone size={12} aria-hidden="true" /> {SITE.phoneDisplay}
              </a>
            </div>
          </form>
        </section>
      )}

      <div className={`fixed right-5 z-50 flex flex-col items-end gap-3 ${cookieBar ? 'bottom-36 sm:bottom-20' : 'bottom-5'}`}>
        {!open && (
          <>
            <div ref={phoneRef} className="relative flex flex-col items-center rounded-full border border-border bg-paper-elevated p-1 shadow-[0_8px_24px_-8px_rgba(15,23,42,0.18)]">
              <a
                href={waHref} target="_blank" rel="noopener noreferrer"
                aria-label={`Chat on WhatsApp (${SITE.phoneDisplay})`} title="Chat on WhatsApp"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#128C4B] transition-colors hover:bg-paper-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-accent"
              >
                <FaWhatsapp size={21} aria-hidden="true" />
              </a>
              <span className="my-0.5 h-px w-5 bg-border" aria-hidden="true" />
              {phoneOpen && (
                <div
                  id={phoneCardId} role="dialog" aria-label="Phone number"
                  className="absolute bottom-0 right-14 w-60 rounded-xl border border-border bg-paper-elevated p-3 shadow-[0_8px_24px_rgba(15,23,42,0.12)]"
                >
                  <p className="text-xs text-navy-muted">Call or WhatsApp</p>
                  <p className="mt-0.5 font-mono text-base font-medium tabular-nums text-navy-primary">{SITE.phoneDisplay}</p>
                  <div className="mt-2 flex gap-2">
                    <a href={PHONE_HREF} className="btn-primary inline-flex flex-1 items-center justify-center gap-1.5 px-3 py-1.5 text-sm">
                      <FiPhone size={14} aria-hidden="true" /> Call
                    </a>
                    <button
                      type="button" onClick={copyPhone}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-sm text-navy-body hover:bg-paper-subtle"
                    >
                      {copied ? <><FiCheck size={14} aria-hidden="true" /> Copied</> : <><FiCopy size={14} aria-hidden="true" /> Copy</>}
                    </button>
                  </div>
                </div>
              )}
              <button
                type="button" onClick={() => setPhoneOpen((v) => !v)}
                aria-expanded={phoneOpen} aria-controls={phoneOpen ? phoneCardId : undefined}
                aria-label={`Phone: ${SITE.phoneDisplay}`} title={SITE.phoneDisplay}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full text-navy-primary transition-colors hover:bg-paper-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-accent"
              >
                <FiPhone size={18} aria-hidden="true" />
              </button>
            </div>
          </>
        )}
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls={open ? panelId : undefined}
          aria-label={open ? 'Close' : 'Ask a question'}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-navy-primary px-3.5 text-sm font-medium text-white shadow-[0_8px_24px_-8px_rgba(15,23,42,0.35)] transition-colors hover:bg-cyan-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-accent focus-visible:ring-offset-2 sm:px-5"
        >
          {open ? <FiX size={18} aria-hidden="true" /> : <FiMessageSquare size={18} aria-hidden="true" />}
          <span className="hidden sm:inline">{open ? 'Close' : 'Ask a question'}</span>
        </button>
      </div>
    </>
  )
}

function Message({ role, content, at }) {
  const mine = role === 'user'
  return (
    <div className={mine ? 'flex flex-col items-end' : ''}>
      <p className="mb-1 font-mono text-[11px] text-navy-muted">
        {at && <span className="tabular-nums">{at} · </span>}{mine ? 'You' : 'Orchestrix Labs'}
      </p>
      <div
        className={`whitespace-pre-line rounded-xl px-3.5 py-2.5 text-sm leading-relaxed ${
          mine ? 'max-w-[85%] bg-navy-primary text-white' : 'bg-paper-subtle text-navy-body'
        }`}
      >
        {mine ? content : <Linkified text={content} />}
      </div>
    </div>
  )
}
