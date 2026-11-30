import { Link } from 'react-router-dom'
import { FiArrowRight } from 'react-icons/fi'
import BookCallLink from '../components/BookCallLink'
import SEOHead from '../components/SEOHead'
import FAQSection from '../components/FAQSection'
import ConsultationCTA from '../components/ConsultationCTA'
import CaseStudyCard from '../components/home/CaseStudyCard'
import HowWeWork from '../components/home/HowWeWork'
import WhoItsFor from '../components/home/WhoItsFor'
import FounderSection from '../components/home/FounderSection'
import CallTrace from '../components/home/CallTrace'
import { services } from '../data/services'
import { servicePathFor } from '../data/servicePages'
import { FAQ, SITE, SOCIAL, STATS } from '../lib/site'
import { getSeoPage } from '../lib/seoPages'
import { getHomepageFeaturedProjects } from '../data/publishedProjects'

const fallbackTestimonials = [
  { client_name: 'Verified Upwork Client', client_role: 'AI Framework Development', rating: 5, quote: 'Love working with Shubham, he\'s the best at what he does and he always tries his best! Thanks Shubham!' },
  { client_name: 'Verified Upwork Client', client_role: 'Qualitative Data Analysis', rating: 5, quote: 'Shubham delivered high-quality work on the qualitative analysis project. He had a strong understanding of qualitative research methods, provided well-structured and insightful analysis and ensured that all deliverables were aligned with the project requirements.' },
  { client_name: 'Verified Upwork Client', client_role: 'Web Scraping & Data Collection', rating: 5, quote: 'He was excellent to work with and would highly recommend. Fast, reliable, and did great work.' },
  { client_name: 'Verified Upwork Client', client_role: 'AI & Full-Stack Development', rating: 5, quote: 'Experienced coder for AI related projects offering full stack development, great communicator and cooperator.' },
]

const PROOF = [
  ['Top Rated', 'on Upwork'],
  [STATS.jss, 'Job Success on Upwork'],
  [`${SITE.founderExperienceYears}+ years`, 'shipping production software'],
  [STATS.response, 'reply to every inquiry'],
]

function Hero() {
  return (
    <section className="border-b border-border pb-14 pt-28 sm:pt-32 lg:pb-16 lg:pt-36">
      <div className="container grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,34rem)] lg:gap-16">
        <div>
          <h1 className="max-w-2xl text-4xl font-medium leading-[1.05] tracking-[-0.035em] text-navy-primary text-balance sm:text-5xl lg:text-[3.5rem]">
            Voice agents, CRM automation and AI systems your team can run in production
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-navy-secondary">
            We build and ship them for founders and operations teams: scoped on a 30-minute call,
            delivered in milestones, handed over with documentation.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <BookCallLink className="btn-primary btn-lg" />
            <Link to="/portfolio" className="btn-secondary btn-lg">
              See case studies
            </Link>
          </div>
        </div>
        <CallTrace />
      </div>
      <div className="container mt-14 lg:mt-20">
        <dl className="grid grid-cols-2 gap-x-8 gap-y-6 border-t border-border pt-8 md:grid-cols-4" aria-label="Track record">
          {PROOF.map(([value, label]) => (
            <div key={label}>
              <dt className="sr-only">{label}</dt>
              <dd className="text-2xl font-medium tracking-[-0.02em] text-navy-primary tabular-nums">{value}</dd>
              <dd className="mt-1 text-sm text-navy-muted">{label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

function SectionHead({ title, to, linkLabel }) {
  return (
    <div className="mb-8 flex items-end justify-between gap-4">
      <h2 className="section-heading">{title}</h2>
      {to && (
        <Link to={to} className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-accent hover:text-cyan-hover">
          {linkLabel} <FiArrowRight aria-hidden="true" />
        </Link>
      )}
    </div>
  )
}

function ServicesPreview() {
  return (
    <section className="pt-16 sm:pt-20">
      <div className="container">
        <SectionHead title="What we build" to="/services" linkLabel="All services" />
        <ul className="border-b border-border">
          {services.map((svc) => (
            <li key={svc.id} className="border-t border-border">
              <Link
                to={servicePathFor(svc.id)}
                className="group grid gap-2 py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 md:grid-cols-[18rem_1fr_auto] md:items-baseline md:gap-8"
              >
                <h3 className="text-lg font-semibold text-navy-primary group-hover:text-cyan-accent">{svc.title}</h3>
                <p className="text-sm leading-relaxed text-navy-body">{svc.tagline}</p>
                <FiArrowRight className="hidden text-navy-secondary group-hover:text-cyan-accent md:block" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function FeaturedWork() {
  const featuredProjects = getHomepageFeaturedProjects().slice(0, 3)

  return (
    <section className="section">
      <div className="container">
        <div className="mb-12">
          <h2 className="section-heading mb-4">Case studies</h2>
          <p className="section-subheading">
            Systems we built for clients, with the problem, what we shipped and the stack behind it.
          </p>
        </div>

        {featuredProjects.length === 0 ? (
          <div className="card p-10 text-center">
            <p className="text-xl font-medium text-navy-primary mb-6">
              Featured case studies coming soon
            </p>
            <BookCallLink />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjects.map((project) => (
              <CaseStudyCard key={project.id} project={project} />
            ))}
          </div>
        )}

        <div className="mt-10">
          <Link to="/portfolio" className="link inline-flex items-center gap-2">
            All case studies <FiArrowRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}

function Testimonials() {
  return (
    <section className="section">
      <div className="container">
        <div className="mb-12">
          <h2 className="section-heading mb-4">Client reviews</h2>
          <p className="section-subheading">
            From verified Upwork contracts. Top Rated, {STATS.jss} Job Success, {SITE.founderExperienceYears}+ years of delivery.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
          <figure className="flex flex-col justify-between rounded-2xl bg-navy-primary p-8 text-white sm:p-10">
            <blockquote className="text-xl leading-relaxed tracking-[-0.01em] sm:text-2xl">
              “{fallbackTestimonials[1].quote}”
            </blockquote>
            <figcaption className="mt-8 flex items-center justify-between gap-4 border-t border-white/10 pt-5 text-sm text-dark-muted">
              <span>{fallbackTestimonials[1].client_role}, verified Upwork client</span>
              <span className="tabular-nums" aria-label="Rated 5 out of 5">5.0</span>
            </figcaption>
          </figure>
          <div className="grid gap-6">
            {fallbackTestimonials.filter((_, i) => i !== 1).map((testimonial) => (
              <figure key={testimonial.client_role} className="flex flex-col rounded-2xl border border-border bg-paper-elevated p-6">
                <blockquote className="flex-1 leading-relaxed text-navy-body">“{testimonial.quote}”</blockquote>
                <figcaption className="mt-4 text-sm text-navy-muted">
                  {testimonial.client_role}, verified Upwork client
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
        <div className="mt-10">
          <a
            href={SOCIAL.upwork}
            target="_blank"
            rel="noopener noreferrer"
            className="link inline-flex items-center gap-2"
          >
            All reviews on Upwork <FiArrowRight aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}

function CTABanner() {
  return (
    <section className="section-shell pt-8">
      <div className="container">
        <ConsultationCTA variant="consultation" />
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <SEOHead
        description={getSeoPage('/')?.description}
        path="/"
        faq={FAQ}
      />
      <Hero />
      <ServicesPreview />
      <FeaturedWork />
      <HowWeWork />
      <WhoItsFor />
      <FounderSection />
      <Testimonials />
      <FAQSection />
      <CTABanner />
    </>
  )
}
