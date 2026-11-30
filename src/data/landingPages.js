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
  {
    slug: 'hubspot-automation-services',
    name: 'HubSpot automation and integration',
    title: 'HubSpot Automation & Integration Services',
    description:
      'HubSpot automation and API integration services: lead capture, AI voice qualification, chatbots that create contacts, workflows and reporting, built on the HubSpot API.',
    h1: 'HubSpot automation and integration services',
    lead:
      'We connect HubSpot to the rest of your business: forms that trigger AI qualification calls, chatbots and scrapers that create contacts, and workflows that keep every outcome inside your CRM for sales to own.',
    intro: [
      'HubSpot is where your sales team works, so automation should write back to it, not around it. We build on the HubSpot API and webhooks, so calls, transcripts, meetings and new contacts land on the right record without manual typing.',
      'Typical projects: speed-to-lead calls for new form fills, AI assistants that capture leads into HubSpot, lead discovery that feeds the CRM, and integrations between HubSpot and your other tools.',
    ],
    services: ['workflow-automation', 'voice-ai-agents', 'ai-agents-rag', 'web-scraping-data-pipelines'],
    caseStudies: ['hubspot-voice-lead-qualification', 'retail-flooring-automation-suite', 'ai-estimating-field-ops'],
    reasons: [
      ['CRM stays the source of truth', 'Every automation logs back to HubSpot: call status, recordings, transcripts, meetings and contact details, so sales follow-up never depends on a separate tool.'],
      ['Speed to lead', 'A new form fill can trigger an AI qualification call and meeting booking straight away, instead of waiting for someone to call back.'],
      ['People stay in control', 'Automations hand off to your team at the points you choose. Nothing closes deals or changes records you did not plan for.'],
      ['Beyond HubSpot', 'We also integrate GoHighLevel, AroFlo, Xero, Gmail and Google Sheets, and custom APIs when your stack needs it.'],
    ],
    faq: [
      { q: 'What can you automate in HubSpot?', a: 'Lead capture from chatbots, forms and scraped lead lists; AI voice calls that qualify new leads and book meetings in HubSpot Meetings; logging of call outcomes and transcripts; and syncing HubSpot with your other business tools through the API.' },
      { q: 'Do you use HubSpot workflows or custom code?', a: 'Both. Native HubSpot workflows cover simple rules. When a process needs AI, external systems or logic HubSpot cannot express, we build it on the HubSpot API with webhooks and a small backend service.' },
      { q: 'Can an AI agent call our HubSpot leads?', a: 'Yes. Our HubSpot lead qualification case study shows it end to end: a form submission triggers an outbound SynthFlow call, the meeting is booked in HubSpot, and the call details are logged on the contact for sales.' },
      { q: 'How long does a HubSpot automation project take?', a: 'Workflow automation usually takes 1–2 weeks. Projects that add a voice agent usually take 2–4 weeks. You get the timeline in the written proposal before work starts.' },
    ],
  },
  {
    slug: 'twilio-synthflow-voice-ai-development',
    name: 'Twilio and SynthFlow voice AI development',
    title: 'Twilio & SynthFlow Voice AI Agent Development',
    description:
      'Voice AI agent development on Twilio and SynthFlow: inbound and outbound AI calls, lead qualification, phone ordering, SMS follow-up and CRM logging, built with Python and FastAPI.',
    h1: 'Twilio and SynthFlow voice AI agent development',
    lead:
      'We build AI phone agents on Twilio and SynthFlow that answer and place calls, qualify leads, take orders and book meetings, with a Python backend that writes every result to your systems.',
    intro: [
      'A voice agent is only useful when the call result goes somewhere. We pair the voice platform with a FastAPI backend that receives call webhooks, parses what was said, stores it and triggers the next step: a CRM update, a kitchen ticket, an SMS or a person.',
      'Twilio handles telephony and SMS, SynthFlow runs the conversation, and OpenAI models sit behind it where the flow needs them. We pick the setup based on your call volume, languages and the systems the agent must update.',
    ],
    services: ['voice-ai-agents', 'workflow-automation', 'full-stack-development'],
    caseStudies: ['hubspot-voice-lead-qualification', 'restaurant-voice-ordering', 'twilio-outbound-call-center'],
    reasons: [
      ['Inbound and outbound', 'Agents that answer incoming calls, and outbound systems that call new leads or run dialing campaigns with operator controls.'],
      ['Results land in your systems', 'Webhook handlers turn calls into structured records: CRM fields, orders, meetings and SMS confirmations.'],
      ['Human handoff', 'The agent passes calls to a person or takes a message, based on rules you set.'],
      ['Shipped in weeks', 'Most voice AI projects take 2–4 weeks from discovery call to production.'],
    ],
    faq: [
      { q: 'Why Twilio and SynthFlow?', a: 'Twilio is a reliable base for phone numbers, calls and SMS. SynthFlow runs the AI conversation and sends call events to our backend by webhook. Together they let us build agents quickly and connect them to any system with an API.' },
      { q: 'Can the agent make outbound calls?', a: 'Yes. One case study triggers an outbound qualification call when a HubSpot form is submitted; another is an outbound call-center platform on Twilio Voice with campaign controls.' },
      { q: 'Can it take orders over the phone?', a: 'Yes. Our restaurant platform takes phone orders with SynthFlow, saves them as structured orders, and can print kitchen tickets and send SMS confirmations through Twilio.' },
      { q: 'What does a voice agent cost to run?', a: 'Running costs are mostly per minute: telephony, speech and AI model usage. Our guide on AI voice agent costs explains the parts, and we estimate yours in the proposal.' },
    ],
  },
  {
    slug: 'ai-phone-ordering-for-restaurants',
    name: 'AI phone ordering for restaurants',
    title: 'AI Phone Ordering for Restaurants',
    description:
      'An AI phone ordering agent for restaurants: answers calls, takes orders, sends kitchen tickets and SMS confirmations, across one or many locations. Built on SynthFlow and Twilio.',
    h1: 'AI phone ordering for restaurants',
    lead:
      'An AI voice agent that answers your restaurant phone, takes the order, sends it to the kitchen as a ticket and confirms it by SMS, so staff are not pulled off the floor at peak hours.',
    intro: [
      'Missed and rushed phone orders cost restaurants money. Our voice ordering platform answers calls with SynthFlow, identifies the restaurant and menu, and turns each completed call into a structured order with its items.',
      'Orders can print in the kitchen through PrintNode and trigger an SMS confirmation through Twilio. The platform supports multiple locations with separate staff roles, and customers can also order through a mobile app.',
    ],
    services: ['voice-ai-agents', 'full-stack-development', 'workflow-automation'],
    caseStudies: ['restaurant-voice-ordering', 'hubspot-voice-lead-qualification', 'twilio-outbound-call-center'],
    reasons: [
      ['Orders, not voicemails', 'Every completed call becomes a structured order with items, ready for the kitchen, instead of a note someone has to decode.'],
      ['Kitchen and customer handoff', 'Optional kitchen printing and SMS confirmations close the loop without staff stepping in.'],
      ['Multi-location ready', 'One platform for several restaurants, each with its own menu context and staff roles.'],
      ['Your menu, your rules', 'We set up the menu context and handoff rules with you, and update them as your menu changes.'],
    ],
    faq: [
      { q: 'How does AI phone ordering work?', a: 'The customer calls your number and talks to the AI agent. When the order is complete, the call platform sends it to our backend, which saves the order and items, can print a kitchen ticket and sends the customer an SMS confirmation.' },
      { q: 'Does it work for more than one location?', a: 'Yes. The platform is multi-tenant: each restaurant has its own menu context, and staff roles control who can see and manage orders.' },
      { q: 'Can a customer still reach a person?', a: 'Yes. You decide when the agent hands the call to staff, for example for large orders, complaints or questions it cannot answer.' },
      { q: 'How long does setup take?', a: 'Most voice AI projects take 2–4 weeks from discovery call to production, depending on your menu, ordering system and integrations.' },
    ],
  },
]

export function getLandingPage(slug) {
  return LANDING_PAGES.find((p) => p.slug === slug) || null
}
