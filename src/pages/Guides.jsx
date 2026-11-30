import { Link } from 'react-router-dom'
import { FiArrowRight } from 'react-icons/fi'
import SEOHead from '../components/SEOHead'
import { GUIDES } from '../data/guides'
import { getSeoPage } from '../lib/seoPages'

export default function Guides() {
  const seo = getSeoPage('/guides')
  return (
    <>
      <SEOHead
        title={seo?.title}
        description={seo?.description}
        path="/guides"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Guides', path: '/guides' },
        ]}
      />
      <section className="border-b border-border pb-12 pt-32 sm:pt-36">
        <div className="container max-w-3xl">
          <h1 className="text-4xl font-medium leading-[1.1] tracking-[-0.03em] text-navy-primary sm:text-5xl">{seo?.h1}</h1>
          <p className="mt-6 text-lg leading-relaxed text-navy-secondary">{seo?.lead}</p>
        </div>
      </section>
      <section className="section">
        <div className="container max-w-3xl">
          <ul className="border-b border-border">
            {GUIDES.map((g) => (
              <li key={g.slug} className="border-t border-border">
                <Link to={`/guides/${g.slug}`} className="group block py-7">
                  <h2 className="flex items-center justify-between gap-4 text-xl font-medium text-navy-primary group-hover:text-cyan-hover">
                    {g.shortTitle}
                    <FiArrowRight className="shrink-0 text-navy-muted group-hover:text-cyan-hover" aria-hidden="true" />
                  </h2>
                  <p className="mt-2 leading-relaxed text-navy-secondary">{g.description}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
