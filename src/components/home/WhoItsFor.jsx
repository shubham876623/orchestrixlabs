import BookCallLink from '../BookCallLink'
import { FiCheck } from 'react-icons/fi'

const targetClients = [
  {
    type: 'B2B SaaS companies',
    description: 'Adding AI features to existing products: voice assistants, smart search, automated workflows.',
    examples: [
      'Customer support chatbots',
      'Voice-based CRM data entry',
      'Automated document processing',
    ],
  },
  {
    type: 'Field operations teams',
    description: 'Mobile tools for teams working on-site: inspection apps, offline-first systems, real-time sync.',
    examples: [
      'Field technician scheduling systems',
      'Offline data collection apps',
      'Real-time job tracking dashboards',
    ],
  },
  {
    type: 'Growing tech teams',
    description: 'Engineering bandwidth for strategic projects when your core team is at capacity.',
    examples: [
      'API integrations with third-party services',
      'Database migrations and optimization',
      'Prototype-to-production development',
    ],
  },
]

export default function WhoItsFor() {
  return (
    <section className="section">
      <div className="container">
        <div className="mb-12">
          <h2 className="section-heading mb-4">Who it's for</h2>
          <p className="section-subheading">
            Companies with real users and deadlines that need a system working, not a prototype.
          </p>
        </div>

        <ul className="border-b border-border">
          {targetClients.map((client) => (
            <li key={client.type} className="grid gap-4 border-t border-border py-8 md:grid-cols-[16rem_1fr_1fr] md:gap-8">
              <h3 className="text-lg font-medium text-navy-primary">{client.type}</h3>
              <p className="text-navy-secondary leading-relaxed">{client.description}</p>
              <ul className="space-y-2">
                {client.examples.map((example) => (
                  <li key={example} className="flex items-start gap-2.5 text-sm text-navy-body">
                    <FiCheck className="mt-0.5 shrink-0 text-navy-muted" size={16} aria-hidden="true" />
                    {example}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
          <p className="text-navy-secondary">Not sure it fits? A 30-minute call answers that.</p>
          <BookCallLink />
        </div>
      </div>
    </section>
  )
}
