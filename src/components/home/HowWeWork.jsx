const steps = [
  {
    number: '01',
    title: 'Discovery and planning',
    description: 'We start by understanding your business needs, existing systems, and integration requirements. No generic proposals—we map your actual workflows.',
    duration: '1–2 weeks',
  },
  {
    number: '02',
    title: 'Architecture and design',
    description: 'We design the system architecture, API contracts, and data flows. You get technical specifications and a clear integration roadmap before we write any code.',
    duration: '1–3 weeks',
  },
  {
    number: '03',
    title: 'Development and integration',
    description: 'We build, test, and integrate with your existing systems. Regular demos keep you updated. We handle edge cases, error handling, and production readiness.',
    duration: '4–12 weeks',
  },
  {
    number: '04',
    title: 'Testing and deployment',
    description: 'We deploy to your infrastructure (or ours), run load tests, monitor performance, and provide documentation. Post-launch support ensures smooth operations.',
    duration: '1–2 weeks',
  },
]

export default function HowWeWork() {
  return (
    <section className="section bg-paper-subtle">
      <div className="container">
        <div className="mb-12">
          <h2 className="section-heading mb-4">How we work</h2>
          <p className="section-subheading">
            Four stages from first call to production. You see working software at every milestone.
          </p>
        </div>

        <ol className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-2">
          {steps.map((step) => (
            <li key={step.number} className="bg-paper-elevated p-6 sm:p-8">
              <div className="flex items-baseline justify-between gap-4 font-mono text-xs text-navy-muted">
                <span>{step.number}</span>
                <span className="tabular-nums">{step.duration}</span>
              </div>
              <h3 className="mt-4 text-lg font-medium text-navy-primary">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy-secondary">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
