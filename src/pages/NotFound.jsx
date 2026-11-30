import { Link, useLocation } from 'react-router-dom'
import { FiArrowLeft } from 'react-icons/fi'
import SEOHead from '../components/SEOHead'

const LINKS = [
  { to: '/services', label: 'Services' },
  { to: '/portfolio', label: 'Case studies' },
  { to: '/contact', label: 'Contact' },
]

/**
 * Unknown URLs. Served as dist/404.html (real 404 status on Vercel) and for in-app
 * links that match no route. noindex so stray URLs never compete with real pages.
 */
export default function NotFound() {
  const { pathname } = useLocation()
  return (
    <>
      <SEOHead
        title="Page not found"
        description="This page does not exist. Go to the Orchestrix Labs homepage, services or case studies."
        path={pathname}
        noindex
      />
      <section className="container py-32 text-center">
        <p className="font-mono text-sm text-navy-muted">404</p>
        <h1 className="mt-3 font-display text-3xl font-semibold text-navy-primary">Page not found</h1>
        <p className="mx-auto mt-3 max-w-md text-navy-secondary">
          The link may be old or mistyped. Everything we do is one click away from here.
        </p>
        <Link to="/" className="btn-primary mt-8 inline-flex">
          <FiArrowLeft aria-hidden="true" /> Back to the homepage
        </Link>
        <ul className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
          {LINKS.map((l) => (
            <li key={l.to}>
              <Link to={l.to} className="text-navy-secondary underline underline-offset-2 hover:text-navy-primary">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
