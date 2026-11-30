import { SITE } from '../../lib/site'

export default function FounderSection() {
  return (
    <section className="section">
      <div className="container grid gap-10 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:gap-16">
        {/* A photo goes above the name once a real founder photo is added. */}
        <div>
          <h2 className="section-heading">Work directly with the founder</h2>
          <p className="mt-6 text-lg font-medium text-navy-primary">{SITE.founder}</p>
          <p className="text-navy-secondary">{SITE.founderTitle}</p>
          <div className="mt-5 flex items-center gap-5 text-sm font-medium">
            <a href="https://www.linkedin.com/in/shubham-saini-ai/" target="_blank" rel="noopener noreferrer" className="link-subtle">
              LinkedIn
            </a>
            <a href="https://github.com/orchestrixlabs" target="_blank" rel="noopener noreferrer" className="link-subtle">
              GitHub
            </a>
          </div>
        </div>

        <div className="max-w-2xl space-y-5 text-lg leading-relaxed text-navy-body">
          <p className="text-2xl leading-snug tracking-[-0.01em] text-navy-primary">
            No account managers and no sales team. You get technical conversations from day one and
            timelines based on real development constraints.
          </p>
          <p>
            I have been building software for {SITE.founderExperienceYears}+ years, starting with freelance
            projects and growing into full-stack AI integrations for B2B companies.
          </p>
          <p>
            Most of the work is turning AI prototypes into production systems that handle real load,
            connect to existing infrastructure and ship on time.
          </p>
        </div>
      </div>
    </section>
  )
}
