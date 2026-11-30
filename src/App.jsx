import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect, lazy, Suspense } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import AnalyticsConsentBanner from './components/AnalyticsConsentBanner'
import ChatWidget from './components/ChatWidget'
import usePageTracking from './hooks/usePageTracking'
import useClarity from './hooks/useClarity'
import usePrivateAdminNavigation from './hooks/usePrivateAdminNavigation'
import { LANDING_PAGES } from './data/landingPages'

// Start homepage chunk fetch as soon as App evaluates (overlaps main-bundle parse/exec).
const homePageImport = () => import('./pages/Home')
const homePagePromise = homePageImport()
const Home = lazy(() => homePagePromise)
const Services = lazy(() => import('./pages/Services'))
const ServicePage = lazy(() => import('./pages/ServicePage'))
const Portfolio = lazy(() => import('./pages/Portfolio'))
const PortfolioCaseStudy = lazy(() => import('./pages/PortfolioCaseStudy'))
const PortfolioWorkHistory = lazy(() => import('./pages/PortfolioWorkHistory'))
const About = lazy(() => import('./pages/About'))
const Contact = lazy(() => import('./pages/Contact'))
const Book = lazy(() => import('./pages/Book'))
const Reviews = lazy(() => import('./pages/Reviews'))
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'))
const Dashboard = lazy(() => import('./pages/Dashboard'))
const StaffEditorial = lazy(() => import('./pages/StaffEditorial'))
const NotFound = lazy(() => import('./pages/NotFound'))
const LandingPage = lazy(() => import('./pages/LandingPage'))
const Guides = lazy(() => import('./pages/Guides'))
const Guide = lazy(() => import('./pages/Guide'))

function RouteFallback() {
  return (
    <div className="min-h-[50vh] flex items-center justify-center" role="status" aria-live="polite">
      <div className="w-8 h-8 rounded-full border-2 border-border border-t-cyan-accent animate-spin" />
      <span className="sr-only">Loading page</span>
    </div>
  )
}

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

function AppInner() {
  usePageTracking()
  useClarity()
  usePrivateAdminNavigation()
  const { pathname } = useLocation()
  const isDashboard = pathname.startsWith('/dashboard') || pathname.startsWith('/staff')

  return (
    <>
      <ScrollToTop />
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      {!isDashboard && <Navbar />}
      <main id="main-content">
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/:slug" element={<ServicePage />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/portfolio/:slug" element={<PortfolioCaseStudy />} />
            <Route path="/work-history" element={<PortfolioWorkHistory />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/book" element={<Book />} />
            <Route path="/reviews" element={<Reviews />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/staff" element={<StaffEditorial />} />
            <Route path="/staff/*" element={<StaffEditorial />} />
            <Route path="/guides" element={<Guides />} />
            <Route path="/guides/:slug" element={<Guide />} />
            {LANDING_PAGES.map((p) => (
              <Route key={p.slug} path={`/${p.slug}`} element={<LandingPage page={p} />} />
            ))}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      {!isDashboard && <Footer />}
      {!isDashboard && <ChatWidget />}
      {!isDashboard && <AnalyticsConsentBanner />}
    </>
  )
}

export default function App() {
  return <AppInner />
}
