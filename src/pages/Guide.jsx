import { Link, useParams } from 'react-router-dom'
import { FiArrowRight, FiExternalLink } from 'react-icons/fi'
import SEOHead from '../components/SEOHead'
import BookCallLink from '../components/BookCallLink'
import FAQSection from '../components/FAQSection'
import NotFound from './NotFound'
import { GUIDES, getGuide } from '../data/guides'
import { SERVICE_PAGES } from '../data/servicePages'
import { SITE } from '../lib/site'

function articleSchema(guide, path) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: guide.h1,
    description: guide.description,
    datePublished: guide.published,
    dateModified: guide.updated || guide.published,
    mainEntityOfPage: `${SITE.url}${path}`,
    author: { '@type': 'Organization', name: SITE.name, url: SITE.url },
    publisher: { '@id': `${SITE.url}/#organization` },
  }
}

function formatDate(iso) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
}

export default function Guide() {
  const { slug } = useParams()
  const guide = getGuide(slug)
  if (!guide) return <NotFound />

  const path = `/guides/${guide.slug}`
  const service = SERVICE_PAGES.find((s) => s.slug === guide.service)
  const others = GUIDES.filter((g) => g.slug !== guide.slug)

  return (
    <>
      <SEOHead
        title={guide.title}
        description={guide.description}
        path={path}
        faq={guide.faq}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Guides', path: '/guides' },
          { name: guide.shortTitle, path },
        ]}
        extraSchemas={[articleSchema(guide, path)]}
      />

      <article>
        <header className="border-b border-border pb-12 pt-32 sm:pt-36">
          <div className="container max-w-3xl">
            <nav aria-label="Breadcrumb" className="mb-8 font-mono text-xs text-navy-muted">
              <Link to="/guides" className="hover:text-navy-primary">Guides</Link>
              <span aria-hidden="true"> / </span>
              <span className="text-navy-secondary">{guide.shortTitle}</span>
            </nav>
            <h1 className="text-4xl font-medium leading-[1.1] tracking-[-0.03em] text-navy-primary text-balance sm:text-5xl">{guide.h1}</h1>
            <p className="mt-6 text-lg leading-relaxed text-navy-secondary">{guide.lead}</p>
            <p className="mt-6 font-mono text-xs text-navy-muted">
              {SITE.name} · <time dateTime={guide.updated || guide.published}>{formatDate(guide.updated || guide.published)}</time>
            </p>
          </div>
        </header>

        <div className="container max-w-3xl py-14">
          {guide.sections.map((s) => (
            <section key={s.h2} className="mb-12">
              <h2 className="mb-4 text-2xl font-medium tracking-tight text-navy-primary">{s.h2}</h2>
              {(s.p || []).map((para) => (
                <p key={para} className="mb-4 leading-relaxed text-navy-body">{para}</p>
              ))}
              {s.list && (
                <ul className="mt-2 list-disc space-y-2 pl-5 leading-relaxed text-navy-body marker:text-navy-muted">
                  {s.list.map((item) => <li key={item}>{item}</li>)}
                </ul>
              )}
            </section>
          ))}

          {service && (
            <aside className="rounded-xl border border-border bg-paper-elevated p-6">
              <p className="text-sm text-navy-muted">Related service</p>
              <Link to={`/services/${service.slug}`} className="group mt-1 flex items-center justify-between gap-4 text-lg font-medium text-navy-primary">
                {service.name}
                <FiArrowRight className="text-navy-muted group-hover:text-cyan-hover" aria-hidden="true" />
              </Link>
              <p className="mt-2 text-sm leading-relaxed text-navy-secondary">{service.description}</p>
            </aside>
          )}

          <section className="mt-12" aria-labelledby="sources">
            <h2 id="sources" className="text-sm font-medium text-navy-primary">Sources</h2>
            <ul className="mt-3 space-y-1.5 text-sm">
              {guide.sources.map(([label, url]) => (
                <li key={url}>
                  <a href={url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-navy-secondary underline underline-offset-2 hover:text-navy-primary">
                    {label} <FiExternalLink size={12} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </article>

      <FAQSection items={guide.faq} className="section bg-paper-subtle" />

      <section className="section-shell border-t border-border">
        <div className="container grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-medium tracking-tight text-navy-primary sm:text-3xl">Want a number for your project?</h2>
            <p className="mt-3 max-w-xl text-navy-secondary">
              A 30-minute call is enough to scope it. You get a written proposal with timeline and price before any work starts.
            </p>
            <div className="mt-6"><BookCallLink /></div>
          </div>
          {others.length > 0 && (
            <nav aria-label="More guides">
              <h2 className="text-sm font-medium text-navy-primary">More guides</h2>
              <ul className="mt-4 border-b border-border">
                {others.map((g) => (
                  <li key={g.slug} className="border-t border-border">
                    <Link to={`/guides/${g.slug}`} className="group flex items-center justify-between gap-4 py-3 text-navy-body hover:text-navy-primary">
                      {g.shortTitle}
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
