import { Link } from 'react-router-dom'
import { FiArrowUpRight } from 'react-icons/fi'

/**
 * Hero visual: one run of the HubSpot + voice AI lead-qualification pipeline
 * (published case study hubspot-voice-lead-qualification), drawn as a run log.
 * Labeled as an example run; the steps mirror the case study, the lead is fictional.
 */
const RUN = [
  { t: '14:02:07', event: 'form.submitted', detail: 'HubSpot · Contact us form' },
  { t: '14:02:09', event: 'call.outbound', detail: 'Voice agent dials +1 (512) 555-0147' },
  { t: '14:03:41', event: 'lead.qualified', detail: 'Budget confirmed · decision maker · Q1 start' },
  { t: '14:03:58', event: 'meeting.booked', detail: 'Thu 11:30 CST · sales calendar', key: true },
  { t: '14:04:00', event: 'crm.updated', detail: 'Deal stage → Discovery · transcript attached' },
]

export default function CallTrace() {
  return (
    <figure className="overflow-hidden rounded-2xl border border-border bg-paper-elevated shadow-[0_8px_24px_rgba(15,23,42,0.06)]">
      <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-status-success" aria-hidden="true" />
          <span className="text-sm font-medium text-navy-primary">Lead qualification run</span>
        </div>
        <span className="font-mono text-xs text-navy-muted">example · 1m 53s</span>
      </div>

      <ol className="px-5 py-4 font-mono text-[13px] leading-5">
        {RUN.map((row) => (
          <li
            key={row.event}
            className={`grid grid-cols-[4.5rem_1fr] gap-x-4 rounded-lg px-2 py-2 ${row.key ? 'bg-cyan-subtle' : ''}`}
          >
            <span className="tabular-nums text-navy-muted">{row.t}</span>
            <span>
              <span className={row.key ? 'font-medium text-cyan-hover' : 'text-navy-primary'}>{row.event}</span>
              <span className="mt-0.5 block font-sans text-sm text-navy-secondary">{row.detail}</span>
            </span>
          </li>
        ))}
      </ol>

      <figcaption className="flex items-center justify-between gap-4 border-t border-border bg-paper-subtle px-5 py-3 text-sm">
        <span className="text-navy-secondary">HubSpot · SynthFlow voice agent · FastAPI</span>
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
