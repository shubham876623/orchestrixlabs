export const services = [
  {
    id: 'voice-ai',
    icon: 'voice',
    title: 'Voice AI & Chatbots',
    tagline: 'Conversational systems that qualify, route, and follow through',
    description:
      'We design voice AI agents and chatbots that handle real business conversations—from inbound qualification to support handoff—using telephony APIs, LLMs, and reliable orchestration rather than demo scripts.',
    features: [
      'AI voice agents via Twilio, Retell.ai & SynthFlow',
      'GPT-4 powered conversational flows with function calling',
      'Calendar booking, CRM logging and SMS follow-ups',
      'Multi-language and bilingual support',
      'Human handoff and voicemail fallback',
      'Production-minded deployment and handoff',
    ],
    tools: ['Twilio', 'Retell.ai', 'SynthFlow', 'OpenAI GPT-4', 'FastAPI', 'Supabase'],
    color: 'from-violet-500 to-purple-600',
    accent: 'violet',
  },
  {
    id: 'ml-ai',
    icon: 'brain',
    title: 'Machine Learning & AI',
    tagline: 'Applied AI grounded in your workflows and data',
    description:
      'From RAG document assistants to computer-vision pipelines, we build AI systems tied to concrete operational outcomes—with clear boundaries between shipped capability and exploration.',
    features: [
      'RAG (Retrieval-Augmented Generation) systems with FAISS & LangChain',
      'Custom model training and fine-tuning',
      'Computer vision and image processing pipelines',
      'Multi-agent AI orchestration',
      'OpenAI, Anthropic, and open-source LLM integration',
      'Local, private and cloud-based deployments',
    ],
    tools: ['OpenAI', 'LangChain', 'FAISS', 'PyTorch', 'Replicate', 'Hugging Face'],
    color: 'from-indigo-500 to-blue-600',
    accent: 'indigo',
  },
  {
    id: 'fullstack',
    icon: 'code',
    title: 'Full-Stack Development',
    tagline: 'Durable platforms with clean architecture',
    description:
      'End-to-end web products with Python backends and modern React frontends—architected for maintainability, clear APIs, and deployment practices suited to long-lived business software.',
    features: [
      'Django, FastAPI & Flask backends',
      'React + Vite frontend with Tailwind CSS',
      'RESTful API design with Swagger documentation',
      'PostgreSQL, MySQL, Supabase database design',
      'AWS, Azure & DigitalOcean deployment',
      'CI/CD pipelines, Nginx, SSL configuration',
    ],
    tools: ['Django', 'FastAPI', 'React', 'PostgreSQL', 'AWS', 'Docker'],
    color: 'from-cyan-500 to-teal-600',
    accent: 'cyan',
  },
  {
    id: 'scraping',
    icon: 'globe',
    title: 'Web Scraping & Automation',
    tagline: 'Reliable extraction into structured business data',
    description:
      'We build scrapers and browser automation that extract, transform, and deliver structured data with retry logic, rate discipline, and outputs your systems can trust.',
    features: [
      'Scrapy, Selenium & Playwright scrapers',
      'CAPTCHA and anti-bot bypass techniques',
      'Proxy rotation and rate limiting',
      'Structured CSV, Excel, JSON, database output',
      'Scheduled and triggered scraping pipelines',
      'Google Maps, LinkedIn, MCA and custom portals',
    ],
    tools: ['Python', 'Selenium', 'Playwright', 'Scrapy', 'BeautifulSoup', 'Pandas'],
    color: 'from-emerald-500 to-green-600',
    accent: 'emerald',
  },
  {
    id: 'automation',
    icon: 'workflow',
    title: 'Workflow Automation & Integration',
    tagline: 'Connect tools. Remove operational drag.',
    description:
      'We integrate CRMs, inboxes, calendars, and internal APIs—then automate the repetitive paths with n8n, Zapier, or custom Python—so your team spends time on decisions, not copy-paste.',
    features: [
      'n8n and Zapier workflow design and deployment',
      'CRM, email and calendar automations',
      'Third-party API integration (20+ platforms)',
      'Data entry and form automation',
      'ETL pipelines and report generation',
      'Slack, Notion, Google Workspace integrations',
    ],
    tools: ['n8n', 'Zapier', 'Gmail API', 'HubSpot', 'Airtable', 'Google Sheets'],
    color: 'from-orange-500 to-amber-600',
    accent: 'orange',
  },
]

export const process = [
  {
    step: '01',
    title: 'Discovery call',
    description: 'We understand your goals, requirements, and constraints. You get a clear project breakdown and timeline — no surprises.',
  },
  {
    step: '02',
    title: 'Architecture and planning',
    description: 'We design the technical architecture, select the right stack, and break the project into clear, deliverable milestones.',
  },
  {
    step: '03',
    title: 'Build and iterate',
    description: 'We build fast and show progress regularly. You get working demos at each milestone, with feedback loops baked in.',
  },
  {
    step: '04',
    title: 'Deploy and support',
    description: 'We deploy to production with proper monitoring, SSL, and documentation. Post-launch support is always available.',
  },
]
