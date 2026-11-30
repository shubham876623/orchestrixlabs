import { Link } from 'react-router-dom'
import { FiArrowRight, FiMapPin, FiPhone } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import SEOHead from '../components/SEOHead'
import BookCallLink from '../components/BookCallLink'
import FAQSection from '../components/FAQSection'
import CaseStudyCard from '../components/home/CaseStudyCard'
import { LANDING_PAGES } from '../data/landingPages'
import { SERVICE_PAGES } from '../data/servicePages'
import { process } from '../data/services'
import { getPublishedProjectBySlug, isPublicationApproved } from '../data/publishedProjects'
import { SITE, PHONE_HREF, mapsOpenUrl, whatsappUrl } from '../lib/site'

/** Keyword landing page (data/landingPages.js). Rendered per route in App.jsx. */
export default function LandingPage({ page }) {
  const path = `/${page.slug}`
  const services = page.services.map((s) => SERVICE_PAGES.find((p) => p.slug === s)).filter(Boolean)
  const cases = page.caseStudies
    .map((s) => getPublishedProjectBySlug(s))
    .filter((p) => p && isPublicationApproved(p))
  const others = LANDING_PAGES.filter((p) => p.slug !== page.slug)

  return (
    <>
      <SEOHead
        title={page.title}
        description={page.description}
        path={path}
        faq={page.faq}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: page.name, path },
        ]}
      />

      <section className="border-b border-border pb-16 pt-32 sm:pt-36">
        <div className="container">
          <nav aria-label="Breadcrumb" className="mb-8 font-mono text-xs text-navy-muted">
            <Link to="/" className="hover:text-navy-primary">Home</Link>
            <span aria-hidden="true"> / </span>
            <span className="text-navy-secondary">{page.name}</span>
          </nav>
          <h1 className="max-w-3xl text-4xl font-medium leading-[1.08] tracking-[-0.03em] text-navy-primary text-balance sm:text-5xl">
            {page.h1}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-navy-secondary">{page.lead}</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <BookCallLink className="btn-primary btn-lg" />
            <Link to="/contact" className="btn-secondary btn-lg">Send a project brief</Link>
          </div>
          <dl className="mt-10 flex flex-wrap gap-x-8 gap-y-2 font-mono text-[13px] text-navy-muted">
            <div className="flex gap-2"><dt>Office</dt><dd className="text-navy-primary">{SITE.address.city}, {SITE.address.region}</dd></div>
            <div className="flex gap-2"><dt>Hours</dt><dd className="text-navy-primary">{SITE.businessHours}</dd></div>
            <div className="flex gap-2"><dt>First reply</dt><dd className="text-navy-primary">within {SITE.responseTime}</dd></div>
          </dl>
        </div>
      </section>

      <section className="section">
        <div className="container grid gap-12 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-16">
          <div>
            <h2 className="section-heading mb-6">What we build</h2>
            {page.intro.map((p) => (
              <p key={p} className="mb-4 max-w-2xl leading-relaxed text-navy-body">{p}</p>
            ))}
            <ul className="mt-8 border-b border-border">
              {services.map((s) => (
                <li key={s.slug} className="border-t border-border">
                  <Link to={`/services/${s.slug}`} className="group grid gap-1 py-5 sm:grid-cols-[14rem_1fr_auto] sm:gap-6">
                    <span className="font-medium text-navy-primary group-hover:text-cyan-hover">{s.name}</span>
                    <span className="text-sm leading-relaxed text-navy-secondary">{s.description}</span>
                    <FiArrowRight className="hidden text-navy-muted group-hover:text-cyan-hover sm:block" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <aside className="self-start rounded-xl border border-border bg-paper-elevated p-6">
            <h2 className="text-sm font-medium text-navy-primary">Reach the team</h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a href={whatsappUrl(`Hi ${SITE.name}, I found your ${page.name} page and would like to talk about a project.`)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-navy-body hover:text-cyan-hover">
                  <FaWhatsapp className="text-[#1DA851]" size={16} aria-hidden="true" /> WhatsApp {SITE.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={PHONE_HREF} className="flex items-center gap-2 text-navy-body hover:text-cyan-hover">
                  <FiPhone className="text-navy-muted" size={15} aria-hidden="true" /> Call {SITE.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={mapsOpenUrl()} target="_blank" rel="noopener noreferrer" className="flex items-start gap-2 text-navy-body hover:text-cyan-hover">
                  <FiMapPin className="mt-0.5 shrink-0 text-navy-muted" size={15} aria-hidden="true" /> {SITE.address.formatted}
                </a>
              </li>
            </ul>
          </aside>
        </div>
      </section>

      <section className="section bg-paper-subtle">
        <div className="container">
          <h2 className="section-heading mb-10">Why teams work with us</h2>
          <ul className="border-b border-border">
            {page.reasons.map(([title, text]) => (
              <li key={title} className="grid gap-3 border-t border-border py-7 md:grid-cols-[16rem_1fr] md:gap-8">
                <h3 className="text-lg font-medium text-navy-primary">{title}</h3>
                <p className="max-w-2xl leading-relaxed text-navy-secondary">{text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-navy-secondary">
            Read <Link to="/reviews" className="link">verified client reviews</Link> or the <Link to="/work-history" className="link">full work history</Link>.
          </p>
        </div>
      </section>

      {cases.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="mb-10 flex items-end justify-between gap-4">
              <h2 className="section-heading">Case studies</h2>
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
          {others.length > 0 && (
            <nav aria-label="Related pages">
              <h2 className="text-sm font-medium text-navy-primary">Related</h2>
              <ul className="mt-4 border-b border-border">
                {others.map((p) => (
                  <li key={p.slug} className="border-t border-border">
                    <Link to={`/${p.slug}`} className="group flex items-center justify-between gap-4 py-3 text-navy-body hover:text-navy-primary">
                      {p.name}
                      <FiArrowRight className="text-navy-muted group-hover:text-cyan-hover" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>
      </section>
    </>
  )
}
