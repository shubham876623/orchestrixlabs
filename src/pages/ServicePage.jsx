import { Link, useParams } from 'react-router-dom'
import NotFound from './NotFound'
import { GUIDES } from '../data/guides'
import { LANDING_PAGES } from '../data/landingPages'
import { FiArrowRight, FiCheck } from 'react-icons/fi'
import SEOHead from '../components/SEOHead'
import BookCallLink from '../components/BookCallLink'
import FAQSection from '../components/FAQSection'
import CaseStudyCard from '../components/home/CaseStudyCard'
import { SERVICE_PAGES, getServicePage } from '../data/servicePages'
import { process } from '../data/services'
import { getPublishedProjectBySlug, isPublicationApproved } from '../data/publishedProjects'
import { serviceSchema } from '../lib/seoSchemas'
import { SITE } from '../lib/site'

export default function ServicePage() {
  const { slug } = useParams()
  const page = getServicePage(slug)
  if (!page) return <NotFound />

  const cases = page.caseStudies
    .map((s) => getPublishedProjectBySlug(s))
    .filter((p) => p && isPublicationApproved(p))
  const others = SERVICE_PAGES.filter((p) => p.slug !== page.slug)
  const related = [
    ...GUIDES.filter((g) => g.service === page.slug).map((g) => ({ to: `/guides/${g.slug}`, label: g.shortTitle })),
    ...LANDING_PAGES.filter((l) => l.services[0] === page.slug).map((l) => ({ to: `/${l.slug}`, label: l.name })),
  ]
  const path = `/services/${page.slug}`

  return (
    <>
      <SEOHead
        title={page.title}
        description={page.description}
        path={path}
        faq={page.faq}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
          { name: page.name, path },
        ]}
        extraSchemas={[serviceSchema(page)]}
      />

      <section className="border-b border-border pb-16 pt-32 sm:pt-36">
        <div className="container">
          <nav aria-label="Breadcrumb" className="mb-8 font-mono text-xs text-navy-muted">
            <Link to="/services" className="hover:text-navy-primary">Services</Link>
            <span aria-hidden="true"> / </span>
            <span className="text-navy-secondary">{page.name}</span>
          </nav>
          <h1 className="max-w-3xl text-4xl font-medium leading-[1.08] tracking-[-0.03em] text-navy-primary text-balance sm:text-5xl">
            {page.h1}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-navy-secondary">{page.lead}</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <BookCallLink className="btn-primary btn-lg" />
            <Link to={`/contact`} className="btn-secondary btn-lg">Send a project brief</Link>
          </div>
          <dl className="mt-10 flex flex-wrap gap-x-8 gap-y-2 font-mono text-[13px] text-navy-muted">
            {page.timeline && (
              <div className="flex gap-2"><dt>Typical timeline</dt><dd className="text-navy-primary">{page.timeline}</dd></div>
            )}
            <div className="flex gap-2"><dt>First reply</dt><dd className="text-navy-primary">within {SITE.responseTime}</dd></div>
            <div className="flex gap-2"><dt>Post-launch support</dt><dd className="text-navy-primary">2 weeks on most projects</dd></div>
          </dl>
        </div>
      </section>

      <section className="section">
        <div className="container grid gap-12 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16">
          <div>
            <h2 className="section-heading mb-8">What we build</h2>
            <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {page.builds.map((item) => (
                <li key={item} className="flex items-start gap-3 text-navy-body">
                  <FiCheck className="mt-1 shrink-0 text-navy-muted" size={16} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <aside className="self-start rounded-xl border border-border bg-paper-elevated p-6">
            <h2 className="text-sm font-medium text-navy-primary">Stack we use</h2>
            <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technology">
              {page.tools.map((t) => (
                <li key={t} className="rounded-md border border-border bg-paper-subtle px-2.5 py-1 font-mono text-xs text-navy-secondary">{t}</li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <section className="section bg-paper-subtle">
        <div className="container">
          <h2 className="section-heading mb-10">Where it fits</h2>
          <ul className="border-b border-border">
            {page.fits.map(([who, text]) => (
              <li key={who} className="grid gap-3 border-t border-border py-7 md:grid-cols-[16rem_1fr] md:gap-8">
                <h3 className="text-lg font-medium text-navy-primary">{who}</h3>
                <p className="max-w-2xl leading-relaxed text-navy-secondary">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {cases.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="mb-10 flex items-end justify-between gap-4">
              <h2 className="section-heading">Related case studies</h2>
              <Link to="/portfolio" className="link hidden items-center gap-2 sm:inline-flex">
                All case studies <FiArrowRight aria-hidden="true" />
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {cases.map((project) => <CaseStudyCard key={project.id} project={project} />)}
            </div>
          </div>
        </section>
      )}

      <section className="section bg-paper-subtle">
        <div className="container">
          <h2 className="section-heading mb-10">How a project runs</h2>
          <ol className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-4">
            {process.map((step) => (
              <li key={step.step} className="bg-paper-elevated p-6">
                <span className="font-mono text-xs text-navy-muted">{step.step}</span>
                <h3 className="mt-3 font-medium text-navy-primary">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-secondary">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <FAQSection items={page.faq} className="section" />

      <section className="section-shell border-t border-border">
        <div className="container grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-medium tracking-tight text-navy-primary sm:text-3xl">Talk through your project</h2>
            <p className="mt-3 max-w-xl text-navy-secondary">
              A 30-minute call is enough to tell you whether this fits, what ships first and what it would take.
            </p>
            <div className="mt-6"><BookCallLink /></div>
          </div>
          <nav aria-label="Other services">
            {related.length > 0 && (
              <>
                <h2 className="text-sm font-medium text-navy-primary">Related</h2>
                <ul className="mb-8 mt-4 border-b border-border">
                  {related.map((r) => (
                    <li key={r.to} className="border-t border-border">
                      <Link to={r.to} className="group flex items-center justify-between gap-4 py-3 text-navy-body hover:text-navy-primary">
                        {r.label}
                        <FiArrowRight className="text-navy-muted group-hover:text-cyan-hover" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
            <h2 className="text-sm font-medium text-navy-primary">Other services</h2>
            <ul className="mt-4 border-b border-border">
              {others.map((p) => (
                <li key={p.slug} className="border-t border-border">
                  <Link to={`/services/${p.slug}`} className="group flex items-center justify-between gap-4 py-3 text-navy-body hover:text-navy-primary">
                    {p.name}
                    <FiArrowRight className="text-navy-muted group-hover:text-cyan-hover" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>
    </>
  )
}
