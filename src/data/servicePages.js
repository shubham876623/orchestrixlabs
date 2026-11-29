/**
 * One indexable page per service: /services/<slug>.
 * Timelines appear only where the site FAQ states one (voice, full-stack, automation).
 * Facts come from services.js, the site FAQ and published case studies only.
 * Used by pages/ServicePage.jsx, lib/seoPages.js (prerender + head tags),
 * scripts/update-sitemap.mjs and lib/siteSearch.js.
 */

export const SERVICE_PAGES = [
  {
    slug: 'voice-ai-agents',
    serviceId: 'voice-ai',
    name: 'Voice AI agents and chatbots',
    title: 'Voice AI Agent Development',
    description:
      'Voice AI agents and chatbots that answer calls, qualify leads, take orders and book meetings, connected to your CRM. Built on Twilio, Retell.ai and SynthFlow.',
    h1: 'Voice AI agents that answer, qualify and book for you',
    lead:
      'Phone and chat agents that handle real conversations: inbound calls, lead qualification, ordering and follow-up, with every result written back to your CRM and a person on hand when the call needs one.',
    timeline: '2–4 weeks',
    builds: [
      'Inbound and outbound voice agents on Twilio, Retell.ai or SynthFlow',
      'Lead qualification calls triggered by a form or CRM event',
      'Meeting booking into your sales calendar',
      'Phone ordering connected to kitchen and staff systems',
      'SMS follow-ups, voicemail fallback and human handoff',
      'Bilingual and multi-language conversations',
    ],
    fits: [
      ['Sales teams', 'Inbound leads go cold before anyone calls them back. A voice agent calls within seconds, asks your qualifying questions and books the meeting.'],
      ['Restaurants and order-heavy businesses', 'Staff miss calls at peak hours. The agent takes the order, sends it to the kitchen and confirms by SMS.'],
      ['Support and operations', 'Routine calls take the same five questions every time. The agent answers them and hands anything unusual to a person.'],
    ],
    tools: ['Twilio', 'Retell.ai', 'SynthFlow', 'OpenAI', 'FastAPI', 'Supabase', 'HubSpot'],
    caseStudies: ['hubspot-voice-lead-qualification', 'restaurant-voice-ordering', 'twilio-outbound-call-center'],
    faq: [
      { q: 'How long does it take to build a voice AI agent?', a: 'Most voice AI systems take 2–4 weeks from discovery call to production. You get a timeline in the written proposal before work starts.' },
      { q: 'Which voice platforms do you work with?', a: 'Twilio for telephony, and Retell.ai or SynthFlow for the voice agent, with OpenAI models and function calling behind the conversation. We pick based on your call volume, languages and existing systems.' },
      { q: 'Can the agent update our CRM and calendar?', a: 'Yes. Agents log call outcomes, transcripts and qualification answers to the CRM, and book meetings directly into your calendar. Our HubSpot lead-qualification case study shows this end to end.' },
      { q: 'What happens when the caller needs a person?', a: 'The agent hands the call to a person or takes a message, based on rules you set. Voicemail fallback covers calls outside your hours.' },
    ],
  },
  {
    slug: 'ai-agents-rag',
    serviceId: 'ml-ai',
    name: 'AI agents and RAG assistants',
    title: 'AI Agent & RAG Chatbot Development',
    description:
      'AI agents and RAG assistants that answer from your documents, route tasks and work inside your tools. OpenAI, Anthropic and open-source models, deployed privately or in the cloud.',
    h1: 'AI agents and RAG assistants grounded in your own documents',
    lead:
      'Assistants that answer from your policies, product data and internal knowledge instead of guessing, and agents that route work between your tools, with clear limits on what they can do on their own.',
    timeline: null,
    builds: [
      'RAG assistants over your documents with LangChain and FAISS',
      'Multi-agent systems that route questions and tasks',
      'Customer-facing assistants with CRM lead capture',
      'Computer vision and image processing pipelines',
      'Custom model training and fine-tuning',
      'Local, private or cloud deployment',
    ],
    fits: [
      ['HR and internal operations', 'Staff ask the same policy questions every week. An assistant answers from your documents, in more than one language.'],
      ['Customer support and sales', 'Visitors ask product questions outside business hours. The assistant answers from your knowledge base and captures the lead.'],
      ['Teams with a working prototype', 'The demo works but is not ready for real users. We add retrieval quality, guardrails, monitoring and deployment.'],
    ],
    tools: ['OpenAI', 'Anthropic Claude', 'LangChain', 'FAISS', 'PyTorch', 'Hugging Face', 'FastAPI', 'PostgreSQL'],
    caseStudies: ['bilingual-hr-ai-assistant', 'retail-flooring-automation-suite', 'ml-background-removal'],
    faq: [
      { q: 'What is a RAG assistant?', a: 'Retrieval-augmented generation: the assistant looks up the relevant passages in your documents first, then answers from them. Answers stay tied to your content instead of the model’s general knowledge.' },
      { q: 'Can it run on our own infrastructure?', a: 'Yes. We deploy locally, in your private cloud, or on managed cloud services, depending on where your data is allowed to go.' },
      { q: 'Which models do you use?', a: 'OpenAI, Anthropic and open-source models. We choose per project based on accuracy on your data, cost and privacy requirements.' },
      { q: 'Can you take over an existing prototype?', a: 'Yes. We read the existing code first, then add what production needs: evaluation on real questions, guardrails, monitoring and deployment.' },
    ],
  },
  {
    slug: 'full-stack-development',
    serviceId: 'fullstack',
    name: 'Full-stack web development',
    title: 'Full-Stack Python & React Development',
    description:
      'Custom web platforms and SaaS products with Django, FastAPI or Flask backends and React frontends, deployed on AWS, Azure or DigitalOcean with CI/CD and documentation.',
    h1: 'Web platforms with Python backends and React frontends, built to last',
    lead:
      'Customer portals, internal tools, SaaS products and legacy rewrites, with clear APIs, a database designed for your data and deployment your team can maintain after handover.',
    timeline: '4–8 weeks',
    builds: [
      'Django, FastAPI and Flask backends with documented REST APIs',
      'React + Vite frontends with Tailwind CSS',
      'PostgreSQL, MySQL and Supabase database design',
      'Multi-tenant SaaS platforms',
      'Legacy desktop and VBScript apps rebuilt for the web',
      'AWS, Azure and DigitalOcean deployment with CI/CD, Nginx and SSL',
    ],
    fits: [
      ['Founders building a product', 'You need a working platform, not a slide deck. We scope the first release, build it in milestones and hand over the code.'],
      ['Teams on legacy software', 'An old desktop app holds the business together. We move it to the web and migrate the data without losing records.'],
      ['Teams at capacity', 'Your engineers are on the core product. We take a defined project: an API, an internal tool or a migration.'],
    ],
    tools: ['Python', 'Django', 'FastAPI', 'Flask', 'React', 'PostgreSQL', 'Docker', 'AWS'],
    caseStudies: ['legacy-desktop-to-flask', 'django-ecommerce-data-pipeline', 'restaurant-voice-ordering'],
    faq: [
      { q: 'How long does a full-stack platform take?', a: 'Full-stack platforms typically take 4–8 weeks for the first release. The written proposal breaks it into milestones with a demo at each one.' },
      { q: 'Can you work with our existing codebase?', a: 'Yes. We have migrated legacy systems, added features to existing apps and extended third-party platforms. We read the code before changing it.' },
      { q: 'Who owns the code?', a: 'You do. The repository, documentation and deployment setup are handed over at the end of the project.' },
      { q: 'Do you provide support after launch?', a: 'Most projects include a 2-week post-launch support window, and ongoing maintenance and feature work are available.' },
    ],
  },
  {
    slug: 'web-scraping-data-pipelines',
    serviceId: 'scraping',
    name: 'Web scraping and data pipelines',
    title: 'Web Scraping & Data Pipeline Services',
    description:
      'Web scrapers and data pipelines that collect, clean and deliver structured data on a schedule, with Scrapy, Playwright and Selenium, to CSV, Excel, JSON or your database.',
    h1: 'Web scraping and data pipelines that deliver clean, structured data',
    lead:
      'Scrapers and ETL pipelines that run on a schedule, survive site changes, respect rate limits and deliver data your systems can load without manual cleanup.',
    timeline: null,
    builds: [
      'Scrapy, Playwright and Selenium scrapers',
      'Scheduled and triggered collection pipelines',
      'Supplier catalogs, listings, maps and custom portals',
      'Proxy rotation, retry logic and rate limiting',
      'Cleaning and deduplication before delivery',
      'Output to CSV, Excel, JSON, APIs or your database',
    ],
    fits: [
      ['E-commerce and catalogs', 'Supplier data arrives in a dozen formats. A pipeline collects it, normalizes it and loads it into your catalog.'],
      ['Sales and lead generation', 'Prospects are spread across directories and maps. A scraper builds the list with the fields your team needs.'],
      ['Reporting and research', 'Analysts copy figures by hand every week. A scheduled pipeline does it and keeps the history.'],
    ],
    tools: ['Python', 'Scrapy', 'Playwright', 'Selenium', 'BeautifulSoup', 'Pandas', 'PostgreSQL'],
    caseStudies: ['django-ecommerce-data-pipeline', 'retail-flooring-automation-suite'],
    faq: [
      { q: 'How long does a scraping project take?', a: 'It depends on the number of sources and how the data is delivered. After the discovery call you get a written proposal with the timeline for each source.' },
      { q: 'What formats can you deliver?', a: 'CSV, Excel, JSON, a REST API, or loading directly into PostgreSQL, MySQL or your existing database.' },
      { q: 'What happens when a website changes?', a: 'Pipelines include retry logic and checks that flag when a page structure changes, so broken runs are visible instead of silently returning bad data.' },
      { q: 'Can scraping run on a schedule?', a: 'Yes. Pipelines run on a schedule or on a trigger, and keep a history of every run.' },
    ],
  },
  {
    slug: 'workflow-automation',
    serviceId: 'automation',
    name: 'Workflow automation and CRM integration',
    title: 'Workflow Automation & CRM Integration',
    description:
      'Workflow automation and CRM integration with n8n, Zapier or custom Python: HubSpot, GoHighLevel, email, calendars and internal APIs, connected end to end.',
    h1: 'Workflow automation that connects your CRM, inbox and internal tools',
    lead:
      'We connect the tools your team already uses and automate the repetitive paths between them, from lead capture and estimating to invoicing and reporting, with a person reviewing the steps that need judgment.',
    timeline: '1–2 weeks',
    builds: [
      'n8n and Zapier workflows, or custom Python where they fall short',
      'HubSpot, GoHighLevel and Airtable integrations',
      'Email, calendar and form automations',
      'Estimating, invoicing and field-service workflows',
      'ETL pipelines and scheduled Excel or dashboard reports',
      'Slack, Notion and Google Workspace integrations',
    ],
    fits: [
      ['Field-service businesses', 'Quotes, jobs and invoices live in different systems. Automation moves the data between them, with invoices reviewed before they go out.'],
      ['Sales teams on a CRM', 'Leads arrive from forms, ads and calls. Automation routes, enriches and logs each one so nothing sits unassigned.'],
      ['Owners who need reports', 'Sales exports get rebuilt into a spreadsheet every week. A scheduled report does it and lands in your inbox.'],
    ],
    tools: ['n8n', 'Zapier', 'Python', 'HubSpot', 'GoHighLevel', 'Airtable', 'Gmail API', 'Google Sheets'],
    caseStudies: ['ai-estimating-field-ops', 'hubspot-voice-lead-qualification', 'retail-flooring-automation-suite'],
    faq: [
      { q: 'How long does an automation project take?', a: 'Automation bots typically take 1–2 weeks. Larger integrations across several systems are split into milestones in the proposal.' },
      { q: 'n8n, Zapier or custom code?', a: 'We use n8n or Zapier when they cover the workflow cleanly, and custom Python when you need logic, volume or reliability they cannot handle. The proposal explains the choice.' },
      { q: 'Which CRMs do you integrate with?', a: 'HubSpot, GoHighLevel and Airtable among others, plus 20+ third-party APIs including email, calendar, Slack, Notion and Google Workspace.' },
      { q: 'Can a person approve steps before they run?', a: 'Yes. Steps like sending invoices or quotes can wait for a human review, as in our field-service estimating case study.' },
    ],
  },
]

const bySlug = new Map(SERVICE_PAGES.map((p) => [p.slug, p]))
const byServiceId = new Map(SERVICE_PAGES.map((p) => [p.serviceId, p]))

export function getServicePage(slug) {
  return bySlug.get(slug) || null
}

export function servicePathFor(serviceId) {
  const page = byServiceId.get(serviceId)
  return page ? `/services/${page.slug}` : '/services'
}
