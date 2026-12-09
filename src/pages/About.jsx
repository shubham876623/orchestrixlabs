import { Link } from 'react-router-dom'
import { SITE, STATS } from '../lib/site'
import SEOHead from '../components/SEOHead'
import { getSeoPage } from '../lib/seoPages'

const values = [
  { title: 'Production first', desc: 'Every project is built for real load, error handling and the edge cases a demo never meets.' },
  { title: 'Plain communication', desc: 'Weekly updates, clear milestones and honest assessments, so you always know where the project stands.' },
  { title: 'Focused expertise', desc: `${SITE.founderExperienceYears}+ years of founder experience in Python, AI and automation. We do a few things in depth instead of everything.` },
  { title: 'Measured by outcomes', desc: 'Success means hours saved and errors removed in your operations, not lines of code written.' },
]

const expertise = [
  { category: 'AI and machine learning', items: ['Voice AI on Twilio, Retell.ai and SynthFlow', 'RAG systems with LangChain and FAISS', 'Computer vision with U-2-Net and OpenCV', 'Multi-agent orchestration', 'OpenAI, Claude and open-source LLMs'] },
  { category: 'Full-stack development', items: ['Django, FastAPI and Flask backends', 'React, Vite and Tailwind frontends', 'REST API design and documentation', 'PostgreSQL and MySQL schema design', 'Real-time systems with WebSockets and Supabase'] },
  { category: 'Automation and data', items: ['Selenium, Playwright and Scrapy', 'Proxy rotation and resilient fetching', 'n8n and Zapier workflow design', 'ETL pipelines and data transformation', 'Form automation for web systems'] },
  { category: 'Deployment and operations', items: ['AWS EC2, Azure App Service and DigitalOcean', 'Nginx, SSL/TLS and reverse proxies', 'Docker containers', 'CI/CD pipelines', 'Monitoring and error alerting'] },
]

const stack = ['Python', 'Django', 'FastAPI', 'Flask', 'React', 'OpenAI', 'AWS', 'Docker', 'PostgreSQL', 'MySQL', 'Selenium', 'Tailwind']

const proof = [
  ['Top Rated', 'on Upwork'],
  [STATS.jss, 'Job Success on Upwork'],
  [`${SITE.founderExperienceYears}+ years`, 'founder experience'],
  [STATS.response, 'reply to every inquiry'],
]

const company = [
  ['Legal name', SITE.legalName],
  ['CIN', SITE.cin],
  ['Incorporated', `${SITE.founded}, India`],
  ['Office', SITE.address.formatted],
]

export default function About() {
  return (
    <>
      <SEOHead
        title={getSeoPage('/about')?.title}
        description={getSeoPage('/about')?.description}
        path="/about"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'About', path: '/about' },
        ]}
      />

      {/* Hero */}
      <section className="pt-36 pb-16">
        <div className="container">
          <h1 className="max-w-3xl text-4xl font-medium leading-tight tracking-[-0.03em] text-navy-primary sm:text-5xl">
            An AI engineering company for real-world operations
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-navy-secondary">
            Orchestrix Labs builds voice AI, automation and custom software that connect to the systems a
            business already runs. We take AI from prototype to production: tested, documented and handed over.
          </p>
          <dl className="mt-12 grid grid-cols-2 gap-y-6 border-t border-border pt-8 lg:grid-cols-4">
            {proof.map(([value, label]) => (
              <div key={label}>
                <dt className="sr-only">{label}</dt>
                <dd className="text-2xl font-medium tabular-nums tracking-[-0.02em] text-navy-primary">{value}</dd>
                <dd className="mt-1 text-sm text-navy-secondary">{label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Story */}
      <section className="section">
        <div className="container grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:gap-16">
          <div className="max-w-2xl">
            <h2 className="section-heading">Our story</h2>
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-navy-body">
              <p>
                Orchestrix Labs started from freelance engineering work: years of building AI agents,
                integrations and data pipelines for companies in several countries. The work kept pointing to the
                same gap. AI prototypes are easy to demo and hard to run in production.
              </p>
              <p>
                We close that gap with Python and AI depth and a structured delivery process: written scope,
                milestones you can see working, and documentation at handover. Projects range from healthcare AI
                assistants to restaurant voice ordering systems.
              </p>
              <p>
                {SITE.legalName} was incorporated in India in 2026. We work remote-first with startups and
                growing companies worldwide.
              </p>
            </div>
          </div>

          <aside aria-labelledby="company-details" className="self-start rounded-2xl border border-border bg-paper-elevated p-6 sm:p-8">
            <h2 id="company-details" className="text-base font-medium text-navy-primary">Company details</h2>
            <dl className="mt-5 space-y-4 text-sm">
              {company.map(([label, value]) => (
                <div key={label}>
                  <dt className="text-navy-muted">{label}</dt>
                  <dd className="mt-0.5 text-navy-primary">{value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>

      {/* Values */}
      <section className="section bg-paper-subtle">
        <div className="container">
          <h2 className="section-heading">How we operate</h2>
          <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
            {values.map((v) => (
              <div key={v.title} className="bg-paper-elevated p-6 sm:p-8">
                <h3 className="text-lg font-medium text-navy-primary">{v.title}</h3>
                <p className="mt-2 leading-relaxed text-navy-secondary">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Expertise */}
      <section className="section">
        <div className="container">
          <h2 className="section-heading">Expertise across the AI stack</h2>
          <div className="mt-10 grid gap-x-12 gap-y-10 sm:grid-cols-2">
            {expertise.map((area) => (
              <div key={area.category} className="border-t border-border pt-6">
                <h3 className="text-lg font-medium text-navy-primary">{area.category}</h3>
                <ul className="mt-4 space-y-2 text-navy-secondary">
                  {area.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-12 border-t border-border pt-6 text-sm text-navy-secondary">
            <span className="font-medium text-navy-primary">Core stack: </span>
            {stack.join(', ')}
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="section pt-0">
        <div className="container">
          <div className="rounded-2xl border border-border bg-paper-elevated p-8 sm:p-12">
            <h2 className="text-2xl font-medium tracking-[-0.02em] text-navy-primary sm:text-3xl">Ready to work together?</h2>
            <p className="mt-3 max-w-xl text-lg text-navy-secondary">
              Tell us what you need to build. We reply within {SITE.responseTime} with an honest assessment.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/contact" className="btn-primary btn-lg">Request a consultation</Link>
              <Link to="/portfolio" className="btn-secondary btn-lg">See our work</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
