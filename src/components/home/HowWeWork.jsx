const steps = [
  {
    number: '01',
    title: 'Discovery and planning',
    description: 'We start by understanding your business needs, existing systems, and integration requirements. No generic proposals: we map your actual workflows.',
  },
  {
    number: '02',
    title: 'Architecture and design',
    description: 'We design the system architecture, API contracts, and data flows. You get technical specifications and a clear integration roadmap before we write any code.',
  },
  {
    number: '03',
    title: 'Development and integration',
    description: 'We build, test, and integrate with your existing systems. Regular demos keep you updated. We handle edge cases, error handling, and production readiness.',
  },
  {
    number: '04',
    title: 'Testing and deployment',
    description: 'We deploy to your infrastructure (or ours), run load tests, monitor performance, and provide documentation. Post-launch support ensures smooth operations.',
  },
]

export default function HowWeWork() {
  return (
    <section className="section bg-dark-section text-dark-text">
      <div className="container">
        <div className="mb-12 grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,28rem)] lg:items-end">
          <h2 className="text-3xl font-medium tracking-[-0.02em] text-white sm:text-4xl">How we work</h2>
          <p className="text-lg leading-relaxed text-dark-muted">
            Four stages from first call to production. You see working software at every milestone, and the timeline is set in your written proposal based on the scope.
          </p>
        </div>

        <ol className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <li key={step.number} className="flex flex-col bg-dark-section p-6 sm:p-8">
              <span className="font-mono text-sm text-cyan-muted">{step.number}</span>
              <h3 className="mt-8 text-lg font-medium text-white">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-dark-muted">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
