/**
 * Keyword landing pages at the site root (e.g. /ai-automation-agency-india).
 * One search intent per page. Facts only from site.js, servicePages.js and published
 * case studies: no invented prices, client counts or "best" claims.
 * Used by pages/LandingPage.jsx, App.jsx routes, lib/seoPages.js (prerender + head tags),
 * scripts/update-sitemap.mjs and scripts/lib/indexnow-config.mjs.
 */

export const LANDING_PAGES = [
  {
    slug: 'ai-automation-agency-india',
    name: 'AI automation agency in India',
    title: 'AI Automation Agency in India',
    description:
      'Orchestrix Labs is an AI automation agency in India building AI agents, voice AI, n8n and Zapier workflows and CRM automation. Based in Mohali, working in IST.',
    h1: 'AI automation agency in India for AI agents, voice AI and workflow automation',
    lead:
      'Orchestrix Labs is an AI automation agency based in Mohali, Punjab. We build AI agents, voice agents, n8n and Zapier workflows and custom software for Indian and international teams, and run them in production.',
    intro: [
      'Most automation projects stall between the demo and daily use. We scope each project on a 30-minute call, deliver it in milestones, and hand it over with documentation so your team can run it.',
      'We work in Indian Standard Time, reply within 24 hours, and you can reach the team on WhatsApp or by phone as well as email.',
    ],
    services: ['workflow-automation', 'ai-agents-rag', 'voice-ai-agents', 'full-stack-development', 'web-scraping-data-pipelines'],
    caseStudies: ['hubspot-voice-lead-qualification', 'retail-flooring-automation-suite', 'ai-estimating-field-ops'],
    reasons: [
      ['Production, not prototypes', 'Projects are delivered in milestones and handed over with documentation, and most include 2 weeks of post-launch support.'],
      ['Indian time zone', 'Working hours are Mon–Fri, 9:00 AM – 6:00 PM IST, so calls and fixes happen in your working day, not overnight.'],
      ['Verified delivery record', 'Top Rated on Upwork with verified client reviews. Read them on the reviews page before you talk to us.'],
      ['One team, end to end', 'AI models, automation, backend, frontend and integrations under one team, so nothing gets lost between vendors.'],
    ],
    faq: [
      { q: 'What does an AI automation agency do?', a: 'We find the repetitive work in your operations, such as lead follow-up, data entry, reporting or answering routine questions, and build systems that do it for you: AI agents, voice agents, and workflows in n8n, Zapier or custom Python, connected to your CRM and tools.' },
      { q: 'Where is Orchestrix Labs based?', a: 'Our office is at C157, Phase 7, Industrial Area, Mohali, Punjab. We work remote-first with clients across India and abroad, mostly over video calls.' },
      { q: 'How long does an automation project take?', a: 'Workflow automation usually takes 1–2 weeks, voice AI agents 2–4 weeks and full-stack platforms 4–8 weeks. You get a timeline in the written proposal before work starts.' },
      { q: 'Do you work with n8n and Zapier?', a: 'Yes. We build on n8n, Zapier and custom Python, and pick based on your volume, budget and the tools you already use. Our workflow automation page lists the integrations we use most.' },
      { q: 'How is a project priced?', a: 'After a free 30-minute discovery call you get a written proposal with the scope, milestones, timeline and price. Nothing starts until you agree to it.' },
      { q: 'Can we talk in Hindi?', a: 'Yes. Calls and messages can be in English or Hindi.' },
    ],
  },
  {
    slug: 'ai-development-company-chandigarh',
    name: 'AI development company in Chandigarh and Mohali',
    title: 'AI Development Company in Chandigarh & Mohali | Orchestrix Labs',
    description:
      'AI development company in Mohali serving Chandigarh, Mohali and Panchkula: AI agents, voice AI, automation and custom Python and React software, in IST.',
    h1: 'AI development company in Chandigarh and Mohali',
    lead:
      'Orchestrix Labs builds AI agents, voice AI, automation and custom software from our office in Mohali, Punjab, for businesses in Chandigarh, Mohali, Panchkula and across India.',
    intro: [
      'If your team is in the Chandigarh tricity, we work in your time zone and speak your language. Projects start with a 30-minute call and run in milestones you can check at every step.',
      'The same team delivers AI and software projects for clients worldwide, with verified reviews on Upwork and case studies you can read before you call.',
    ],
    services: ['ai-agents-rag', 'voice-ai-agents', 'workflow-automation', 'full-stack-development', 'web-scraping-data-pipelines'],
    caseStudies: ['ai-estimating-field-ops', 'restaurant-voice-ordering', 'bilingual-hr-ai-assistant'],
    reasons: [
      ['Local office', 'Our office is in Phase 7, Industrial Area, Mohali. Most projects run over video calls, so you get the same team whether you are in the tricity or elsewhere.'],
      ['Indian time zone', 'Mon–Fri, 9:00 AM – 6:00 PM IST. Questions get answered in your working day.'],
      ['English or Hindi', 'Talk through requirements in the language your team is comfortable with.'],
      ['Built to run', 'Delivered in milestones, handed over with documentation, with post-launch support on most projects.'],
    ],
    faq: [
      { q: 'Where is your office?', a: 'C157, Phase 7, Industrial Area, Mohali, Punjab. We serve businesses in Chandigarh, Mohali, Panchkula and across India.' },
      { q: 'What kind of AI projects do you build?', a: 'AI agents and assistants that answer from your documents, voice agents that take calls and book meetings, workflow automation with n8n, Zapier and Python, and custom web platforms in Python and React.' },
      { q: 'How do we get started?', a: 'Book a free 30-minute discovery call or send a project brief. We reply within 24 hours with an honest assessment and a practical next step.' },
      { q: 'How long does a project take?', a: 'Workflow automation usually takes 1–2 weeks, voice AI agents 2–4 weeks and full-stack platforms 4–8 weeks. The written proposal gives your exact timeline.' },
      { q: 'Can we talk in Hindi?', a: 'Yes. Calls and messages can be in English or Hindi.' },
    ],
  },
]

export function getLandingPage(slug) {
  return LANDING_PAGES.find((p) => p.slug === slug) || null
}
