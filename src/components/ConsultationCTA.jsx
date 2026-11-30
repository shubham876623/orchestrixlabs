import { Link } from 'react-router-dom'
import { FiArrowRight } from 'react-icons/fi'

const VARIANTS = {
  similar: {
    title: 'Discuss a similar project',
    body: 'Share the workflow you want automated. We respond with a practical scope and no inflated promises.',
    cta: 'Discuss a similar project',
  },
  consultation: {
    title: 'Request a technical consultation',
    body: 'Tell us your stack, constraints, and timeline. We reply within one business day with clear next steps.',
    cta: 'Request a consultation',
  },
  automation: {
    title: 'Our AI automation work',
    body: 'See how we connect CRM, voice, field ops, and retrieval systems for operators who need production delivery.',
    cta: 'See AI automation work',
    to: '/portfolio?category=Automation',
  },
  voice: {
    title: 'Talk about your voice AI requirements',
    body: 'From inbound qualification to multi-tenant ordering, we build telephony systems with human-reviewed controls.',
    cta: 'Discuss voice AI',
  },
}

/**
 * Non-intrusive consultation CTA. Never pulls private contracts or GPT profiles.
 */
export default function ConsultationCTA({
  variant = 'consultation',
  href,
  className = '',
  compact = false,
}) {
  const config = VARIANTS[variant] || VARIANTS.consultation
  const to = href || config.to || '/contact'

  return (
    <aside
      className={[
        'rounded-2xl border border-border bg-paper-elevated',
        compact ? 'p-6 sm:p-8' : 'p-8 sm:p-12',
        className,
      ].join(' ')}
    >
      <h2 className="text-2xl font-medium tracking-[-0.02em] text-navy-primary sm:text-3xl">
        {config.title}
      </h2>
      <p className="mt-3 max-w-xl text-sm leading-relaxed text-navy-body sm:text-base">
        {config.body}
      </p>
      <Link to={to} className="btn-primary btn-lg mt-8">
        {config.cta} <FiArrowRight aria-hidden="true" />
      </Link>
    </aside>
  )
}
