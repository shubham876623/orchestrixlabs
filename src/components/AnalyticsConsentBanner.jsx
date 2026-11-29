import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  getAnalyticsConsent,
  hasAnalyticsConsentDecision,
  OPEN_PRIVACY_PREFERENCES_EVENT,
  setAnalyticsConsent,
} from '../lib/analyticsConsent'
import {
  isClarityScriptPresent,
  isPrivateAdminPath,
  withdrawClarity,
} from '../lib/clarity'

/**
 * First-visit opt-in banner + persistent Cookie Settings / Privacy Preferences panel.
 * Hidden on private admin routes (/dashboard, /staff, /admin).
 *
 * Withdrawal after a prior grant persists "denied" then reloads the document so
 * Clarity cannot keep a live SPA agent transmitting.
 */
export default function AnalyticsConsentBanner() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [consent, setConsent] = useState(() => getAnalyticsConsent())

  useEffect(() => {
    if (isPrivateAdminPath(pathname)) {
      setOpen(false)
      return
    }
    setConsent(getAnalyticsConsent())
    // Show immediately; copy stays compact so hero remains the LCP candidate.
    if (!hasAnalyticsConsentDecision()) setOpen(true)
  }, [pathname])

  useEffect(() => {
    const onOpen = () => {
      if (isPrivateAdminPath(window.location.pathname)) return
      setConsent(getAnalyticsConsent())
      setOpen(true)
    }
    window.addEventListener(OPEN_PRIVACY_PREFERENCES_EVENT, onOpen)
    return () => window.removeEventListener(OPEN_PRIVACY_PREFERENCES_EVENT, onOpen)
  }, [])

  if (!open || isPrivateAdminPath(pathname)) return null

  const choose = (value) => {
    const previous = getAnalyticsConsent()
    const hadClarity = isClarityScriptPresent() || typeof window.clarity === 'function'

    if (value === 'denied') {
      // Persist first so a reload boots with denied consent and never re-inits Clarity.
      setAnalyticsConsent('denied')
      setConsent('denied')
      setOpen(false)
      const needsReload = previous === 'granted' || hadClarity
      withdrawClarity({ reload: needsReload })
      return
    }

    setAnalyticsConsent('granted')
    setConsent('granted')
    setOpen(false)
  }

  const statusLabel =
    consent === 'granted'
      ? 'Optional analytics (Microsoft Clarity and first-party page views) are currently allowed.'
      : consent === 'denied'
        ? 'Optional analytics are currently declined.'
        : 'Choose whether optional analytics may run on public pages.'

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-label="Cookie settings and privacy preferences"
      className="fixed inset-x-0 bottom-0 z-[60] border-t border-border bg-paper-elevated/95 backdrop-blur-sm"
    >
      <div className="container flex flex-col gap-3 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <p className="text-sm leading-5 text-navy-secondary">
          <span className="sr-only">{statusLabel} </span>
          Optional analytics (Microsoft Clarity and page views) run only if you accept.{' '}
          <Link
            to="/privacy-policy#cookies-analytics"
            className="font-medium text-navy-primary underline underline-offset-2 hover:text-cyan-hover"
            onClick={() => setOpen(false)}
          >
            Privacy policy
          </Link>
        </p>
        <div className="flex shrink-0 items-center gap-2">
          {hasAnalyticsConsentDecision() && (
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2 text-sm text-navy-secondary hover:bg-paper-subtle hover:text-navy-primary"
              aria-label="Close cookie settings"
            >
              Close
            </button>
          )}
          <button
            type="button"
            onClick={() => choose('denied')}
            className="rounded-lg px-3 py-2 text-sm font-medium text-navy-secondary hover:bg-paper-subtle hover:text-navy-primary"
          >
            {consent === 'granted' ? 'Withdraw analytics' : 'Decline'}
          </button>
          <button type="button" onClick={() => choose('granted')} className="btn-secondary py-2 text-sm">
            {consent === 'granted' ? 'Keep analytics on' : 'Accept analytics'}
          </button>
        </div>
      </div>
    </div>
  )
}
