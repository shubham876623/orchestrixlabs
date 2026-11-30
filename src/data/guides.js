/**
 * Guides at /guides/<slug>: answers to the questions buyers search before hiring.
 * Third-party figures are attributed to their source in the text and listed in `sources`.
 * Our own claims come only from site.js, servicePages.js and published case studies.
 * Used by pages/Guide.jsx, pages/Guides.jsx, App.jsx, lib/seoPages.js,
 * scripts/update-sitemap.mjs and scripts/lib/indexnow-config.mjs.
 */

export const GUIDES = [
  {
    slug: 'ai-voice-agent-cost',
    title: 'AI Voice Agent Cost: Build and Running Costs',
    shortTitle: 'How much does an AI voice agent cost?',
    description:
      'What an AI voice agent costs to build and run: published price ranges, what drives cost, per-minute running costs, and how to keep the first version small.',
    h1: 'How much does an AI voice agent cost to build and run?',
    lead:
      'Published estimates for custom AI voice agents run from about $15,000 to $150,000 or more, and running costs are charged per minute. Here is what drives the number and how to keep a first version small.',
    published: '2026-11-30',
    service: 'voice-ai-agents',
    sections: [
      {
        h2: 'The short answer',
        p: [
          'There is no official price list for custom voice agents, so every figure you find comes from a vendor or consultancy. Treat them as direction, not a quote.',
        ],
        list: [
          'Raftlabs puts a custom voice AI agent at $15,000–$150,000+ depending on complexity, and a production agent at $35,000–$80,000.',
          'Master of Code suggests a simple FAQ agent with calendar booking might cost $25,000–$50,000 to build.',
          'Murf puts all-in running costs for a production voice agent at $0.07–$0.49 per minute.',
          'Turnkey platforms skip the build: CloudTalk, for example, starts at $349 a month including 1,000 calling minutes.',
        ],
      },
      {
        h2: 'What drives the build cost',
        p: [
          'The voice conversation itself is rarely the expensive part. Raftlabs estimates that connecting the agent to your CRM, booking or ordering system is typically 40–60% of the engineering work.',
        ],
        list: [
          'Integrations: every system the agent reads from or writes to (CRM, calendar, POS, ticketing) adds work.',
          'Call flows: one flow, like booking a meeting, is far cheaper than an agent that handles ten kinds of call.',
          'Inbound or outbound: outbound calling adds campaign logic, retries, consent and compliance rules.',
          'Languages and accents: each language needs testing with real callers.',
          'Handoff to people: transferring calls or taking messages needs rules and staff-side tooling.',
          'Recording and data: what you store, for how long and who can see it.',
        ],
      },
      {
        h2: 'What it costs to run',
        p: [
          'Running costs are mostly per minute of conversation, and they stack: the phone line, speech-to-text, the AI model, text-to-speech, and the voice platform fee. Long calls and high volumes matter more than the build price over a year, so estimate minutes per month before choosing a platform.',
        ],
      },
      {
        h2: 'Custom build or ready-made platform?',
        p: [
          'A ready-made voice product is cheaper to start when your calls are standard and it already integrates with your tools. A custom build makes sense when calls must update your own systems, follow your business rules, or work across several locations.',
          'A middle path is what we usually build: a voice platform such as SynthFlow on Twilio for the conversation and telephony, plus a small backend that turns each call into records in your systems. You avoid building speech technology yourself and still own the integration.',
        ],
      },
      {
        h2: 'How to keep the first version small',
        list: [
          'Start with one call type that happens often, such as calling new leads or taking repeat orders.',
          'Write results to the system your team already uses instead of building a new dashboard.',
          'Decide the handoff rules up front: when the agent passes the call to a person.',
          'Measure minutes and outcomes for a few weeks before adding more flows.',
        ],
      },
      {
        h2: 'How we price voice AI projects',
        p: [
          'After a free 30-minute discovery call you get a written proposal with scope, milestones, timeline and price. Most of our voice AI projects take 2–4 weeks from discovery call to production. Our case studies show the kinds of agents we build: HubSpot lead qualification calls, restaurant phone ordering, and an outbound call center on Twilio.',
        ],
      },
    ],
    faq: [
      { q: 'How much does it cost to build an AI voice agent?', a: 'Published estimates range from about $15,000 to $150,000 or more for custom builds, with simple FAQ and booking agents often quoted at $25,000–$50,000. Integrations with your systems are usually the biggest cost driver.' },
      { q: 'How much does an AI voice agent cost per minute?', a: 'Murf puts all-in running costs at roughly $0.07–$0.49 per minute, covering telephony, speech recognition, the AI model and voice output.' },
      { q: 'How long does it take to build a voice AI agent?', a: 'It depends on scope. Most of our voice AI projects take 2–4 weeks from discovery call to production; larger multi-flow systems take longer.' },
    ],
    sources: [
      ['Raftlabs: voice AI development cost', 'https://www.raftlabs.com/blog/voice-ai-development-cost'],
      ['Master of Code: voice AI development costs', 'https://masterofcode.com/blog/voice-ai-development-costs'],
      ['Murf: how much do AI voice agents cost', 'https://murf.ai/blog/how-much-do-ai-voice-agents-cost'],
      ['CloudTalk: how much does voice AI cost', 'https://www.cloudtalk.io/blog/how-much-does-voice-ai-cost/'],
    ],
  },
  {
    slug: 'n8n-vs-zapier',
    title: 'n8n vs Zapier: Which Should You Use?',
    shortTitle: 'n8n vs Zapier: which should you use?',
    description:
      'n8n vs Zapier compared: how each one bills, self-hosting and licensing, ease of use, AI workflows, and when custom code beats both.',
    h1: 'n8n vs Zapier: which automation tool fits your business?',
    lead:
      'Zapier is the fastest way for a non-technical team to connect apps. n8n costs less for complex, high-volume workflows and can run on your own server. Here is how to choose.',
    published: '2026-11-30',
    service: 'workflow-automation',
    sections: [
      {
        h2: 'The short answer',
        list: [
          'Choose Zapier when your team wants to build simple automations themselves, between popular apps, at low volume.',
          'Choose n8n when workflows have many steps, branches or loops, run thousands of times, handle data you want to keep in-house, or include AI steps.',
          'Choose custom code when the process is core to the business, needs strict error handling, or outgrows both tools.',
        ],
      },
      {
        h2: 'How they bill: tasks vs executions',
        p: [
          'This is the biggest practical difference. Zapier bills tasks: each qualifying action step in a Zap counts, although triggers and some built-in steps such as Filter, Formatter and Paths do not. n8n Cloud bills executions: one run of a workflow counts once, however many steps it has.',
          'For a five-step workflow that runs 10,000 times a month, that can mean tens of thousands of Zapier tasks versus 10,000 n8n executions. Plan prices change often and third-party comparisons disagree, so check both pricing pages with your own volumes.',
        ],
      },
      {
        h2: 'Self-hosting and licensing',
        p: [
          'Zapier is cloud-only. n8n can also be self-hosted. The self-hosted Community edition is free under n8n’s Sustainable Use License, which covers using it to automate your own business. It is not OSI open source, and it does not let you host n8n as a paid service for others or let your clients build workflows on your instance; that needs a commercial agreement with n8n.',
          'Self-hosting removes execution limits and keeps data on your own infrastructure, but someone has to run updates, backups and monitoring.',
        ],
      },
      {
        h2: 'Ease of use',
        p: [
          'Zapier is built for non-technical users and has one of the largest app directories. n8n is visual too, but it suits people comfortable with data structures, and it lets you drop into JavaScript or Python inside a workflow when a built-in node is not enough.',
        ],
      },
      {
        h2: 'AI workflows',
        p: [
          'Both can call AI models. n8n includes AI agent and LangChain-based nodes, which makes it practical to build multi-step AI workflows such as reading an email, looking something up, and drafting a reply. For assistants that must answer from your own documents, a dedicated retrieval (RAG) setup is usually more reliable than a workflow tool alone.',
        ],
      },
      {
        h2: 'When neither is the right tool',
        p: [
          'Workflow tools are excellent glue, but some processes outgrow them: high-volume data pipelines, integrations that must never silently fail, or logic that changes often and needs tests. There a small Python service is easier to maintain. We build on n8n, Zapier or custom Python and choose based on your volume, budget and the tools you already use.',
        ],
      },
    ],
    faq: [
      { q: 'Is n8n cheaper than Zapier?', a: 'For multi-step, high-volume workflows it usually is, because n8n counts one execution per workflow run while Zapier counts each qualifying step as a task. For a few simple automations the difference is small. Check both pricing pages with your own volumes.' },
      { q: 'Is n8n free?', a: 'The self-hosted Community edition is free to use for automating your own business under the Sustainable Use License. You pay for the server you run it on. n8n Cloud and enterprise features are paid.' },
      { q: 'Can a non-technical team use n8n?', a: 'Yes for simple workflows, but n8n rewards some technical comfort. Zapier is easier for teams that want to build everything themselves without help.' },
    ],
    sources: [
      ['n8n: Sustainable Use License', 'https://docs.n8n.io/n8n-community-license/sustainable-use-license'],
      ['n8n: license FAQ', 'https://docs.n8n.io/n8n-community-license/community-license/license-faq'],
      ['n8n vs Zapier (n8n)', 'https://www.n8n.io/vs/zapier'],
      ['Zapier: n8n pricing', 'https://zapier.com/blog/n8n-pricing/'],
      ['Activepieces: n8n vs Zapier pricing', 'https://www.activepieces.com/blog/n8n-vs-zapier-pricing-which-costs-less-2026'],
    ],
  },
]

export function getGuide(slug) {
  return GUIDES.find((g) => g.slug === slug) || null
}
