import { Link } from 'react-router-dom'
import { FiArrowUpRight } from 'react-icons/fi'

/**
 * Hero visual: one run of the HubSpot + voice AI lead-qualification pipeline
 * (published case study hubspot-voice-lead-qualification), drawn as a run log.
 * Labeled as an example run; the steps mirror the case study, the lead is fictional.
 * Rows reveal once on load (CSS only, so the text is in the prerendered HTML).
 */
const RUN = [
  { t: '14:02:07', event: 'form.submitted', detail: 'HubSpot, Contact us form' },
  { t: '14:02:09', event: 'call.outbound', detail: 'Voice agent dials +1 (512) 555-0147', wave: true },
  { t: '14:03:41', event: 'lead.qualified', detail: 'Budget confirmed, decision maker, Q1 start' },
  { t: '14:03:58', event: 'meeting.booked', detail: 'Thu 11:30 CST on the sales calendar', key: true },
  { t: '14:04:00', event: 'crm.updated', detail: 'Deal stage set to Discovery, transcript attached' },
]

// A fixed, hand-shaped speech envelope: two voices taking turns.
const WAVE = [3, 5, 8, 12, 9, 14, 18, 11, 7, 4, 3, 6, 10, 15, 20, 16, 12, 8, 5, 3, 4, 7, 12, 17, 13, 9, 6, 4, 3, 5, 9, 14, 10, 6, 4, 3]

function Waveform() {
  return (
    <div className="mt-2 flex h-6 items-end gap-[3px]" aria-hidden="true">
      {WAVE.map((h, i) => (
        <span
          key={i}
          className={`trace-bar w-[3px] rounded-full ${i < 20 ? 'bg-cyan-accent/70' : 'bg-navy-disabled/70'}`}
          style={{ height: `${h + 4}px`, animationDelay: `${420 + i * 18}ms` }}
        />
      ))}
    </div>
  )
}

export default function CallTrace() {
  return (
    <figure className="relative overflow-hidden rounded-2xl border border-border bg-paper-elevated shadow-[0_1px_2px_rgba(15,23,42,0.04),0_24px_48px_-24px_rgba(15,23,42,0.18)]">
      <div className="flex items-center justify-between gap-4 border-b border-border px-6 py-4">
        <div className="flex items-center gap-2.5">
          <span className="h-2 w-2 rounded-full bg-status-success" aria-hidden="true" />
          <span className="text-sm font-medium text-navy-primary">Lead qualification run</span>
        </div>
        <span className="text-xs tabular-nums text-navy-muted">Example run, 1m 53s</span>
      </div>

      <ol className="px-4 py-3 font-mono text-[13px] leading-5">
        {RUN.map((row, i) => (
          <li
            key={row.event}
            className={`trace-row grid grid-cols-[4.75rem_1fr] gap-x-4 rounded-lg px-3 py-3 ${row.key ? 'bg-cyan-subtle' : ''}`}
            style={{ animationDelay: `${120 + i * 160}ms` }}
          >
            <span className="tabular-nums text-navy-muted">{row.t}</span>
            <span>
              <span className={row.key ? 'font-medium text-cyan-hover' : 'text-navy-primary'}>{row.event}</span>
              <span className="mt-0.5 block font-sans text-sm text-navy-secondary">{row.detail}</span>
              {row.wave && <Waveform />}
            </span>
          </li>
        ))}
      </ol>

      <figcaption className="flex items-center justify-between gap-4 border-t border-border bg-paper-subtle px-6 py-3.5 text-sm">
        <span className="text-navy-secondary">HubSpot, SynthFlow voice agent, FastAPI</span>
        <Link
          to="/portfolio/hubspot-voice-lead-qualification"
          className="inline-flex items-center gap-1 font-medium text-cyan-hover hover:text-navy-primary"
        >
          Case study <FiArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </figcaption>
    </figure>
  )
}
