/**
 * Rebuild public/sitemap.xml from static public routes + full case studies only.
 * Card-only approved projects appear on /portfolio listing but are not indexed as
 * /portfolio/{slug} (aligned with prerender-routes.mjs).
 */
import { writeFileSync } from 'node:fs'
import { APPROVED_PUBLIC_PROJECTS } from '../src/data/portfolioApprovedProjects.js'
import { SERVICE_PAGES } from '../src/data/servicePages.js'
import { LANDING_PAGES } from '../src/data/landingPages.js'
import { GUIDES } from '../src/data/guides.js'

const caseStudies = APPROVED_PUBLIC_PROJECTS.filter(
  (p) => p.publicationApproved === true && p.hasCaseStudy === true && p.slug
).sort(
  (a, b) =>
    (a.flagshipRank ?? 99) - (b.flagshipRank ?? 99) || a.title.localeCompare(b.title)
)

const urls = [
  ['https://orchestrixlabs.com/', 'weekly', '1.0'],
  ['https://orchestrixlabs.com/services', 'monthly', '0.9'],
  ...SERVICE_PAGES.map((p) => [`https://orchestrixlabs.com/services/${p.slug}`, 'monthly', '0.9']),
  ...LANDING_PAGES.map((p) => [`https://orchestrixlabs.com/${p.slug}`, 'monthly', '0.9']),
  ['https://orchestrixlabs.com/guides', 'weekly', '0.7'],
  ...GUIDES.map((g) => [`https://orchestrixlabs.com/guides/${g.slug}`, 'monthly', '0.7']),
  ['https://orchestrixlabs.com/portfolio', 'weekly', '0.9'],
  ['https://orchestrixlabs.com/work-history', 'weekly', '0.9'],
  ...caseStudies.map((p) => [`https://orchestrixlabs.com/portfolio/${p.slug}`, 'monthly', '0.8']),
  ['https://orchestrixlabs.com/about', 'monthly', '0.8'],
  ['https://orchestrixlabs.com/reviews', 'monthly', '0.8'],
  ['https://orchestrixlabs.com/contact', 'monthly', '0.9'],
  ['https://orchestrixlabs.com/privacy-policy', 'yearly', '0.4'],
]

const body =
  `<?xml version="1.0" encoding="UTF-8"?>\n` +
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  urls
    .map(
      ([loc, cf, pr]) =>
        `  <url>\n    <loc>${loc}</loc>\n    <changefreq>${cf}</changefreq>\n    <priority>${pr}</priority>\n  </url>`
    )
    .join('\n') +
  `\n</urlset>\n`

writeFileSync(new URL('../public/sitemap.xml', import.meta.url), body)
console.log('sitemap urls', urls.length, 'case studies', caseStudies.length)
