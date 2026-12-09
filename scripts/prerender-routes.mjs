/**
 * Post-Vite build: emit route-specific static HTML for public indexable pages.
 * Uses seoPages.js + publication-approved case studies (no Puppeteer / no dashboard).
 * Each page gets the real React markup from the SSR bundle (dist-ssr/entry-server.js),
 * which main.jsx hydrates. The untouched template is kept as dist/app-shell.html for
 * the SPA catch-all rewrite (dashboard, unknown routes), so those never hydrate
 * another page's markup.
 * Vercel serves these files before the SPA catch-all rewrite.
 */
import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

process.env.NODE_ENV = 'production'
const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const distDir = join(root, 'dist')
const indexPath = join(distDir, 'index.html')
const shellPath = join(distDir, 'app-shell.html')
const ssrEntry = join(root, 'dist-ssr', 'entry-server.js')

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function absoluteTitle(title) {
  if (!title) return 'Orchestrix Labs'
  return title.includes('Orchestrix Labs') ? title : `${title} — Orchestrix Labs`
}

function replaceOrInsertMeta(html, { attr, key, content }) {
  const escaped = escapeHtml(content)
  const re = new RegExp(
    `<meta[^>]*${attr}=["']${key}["'][^>]*>`,
    'i'
  )
  const tag = `<meta data-rh="true" ${attr}="${key}" content="${escaped}" />`
  if (re.test(html)) return html.replace(re, tag)
  return html.replace(/<\/head>/i, `    ${tag}\n  </head>`)
}

function replaceTitle(html, title) {
  const escaped = escapeHtml(title)
  if (/<title[^>]*>[\s\S]*?<\/title>/i.test(html)) {
    return html.replace(/<title[^>]*>[\s\S]*?<\/title>/i, `<title data-rh="true">${escaped}</title>`)
  }
  return html.replace(/<\/head>/i, `    <title data-rh="true">${escaped}</title>\n  </head>`)
}

function replaceCanonical(html, href) {
  const escaped = escapeHtml(href)
  const tag = `<link data-rh="true" rel="canonical" href="${escaped}" />`
  if (/<link[^>]*rel=["']canonical["'][^>]*>/i.test(html)) {
    return html.replace(/<link[^>]*rel=["']canonical["'][^>]*>/i, tag)
  }
  return html.replace(/<\/head>/i, `    ${tag}\n  </head>`)
}

function injectRootShell(html, { h1, lead, path }) {
  // Visually hidden: keeps crawler/no-JS text without painting a layout that React then
  // replaces (that swap was a major intermittent CLS source in mobile Lighthouse).
  const shell = `
    <div id="prerender-shell" class="sr-only" data-prerender-path="${escapeHtml(path)}">
      <header>
        <p>Orchestrix Labs</p>
        <h1>${escapeHtml(h1)}</h1>
        <p>${escapeHtml(lead)}</p>
      </header>
      <nav aria-label="Primary">
        <a href="/">Home</a>
        <a href="/services">Services</a>
        <a href="/portfolio">Portfolio</a>
        <a href="/work-history">Work History</a>
        <a href="/about">About</a>
        <a href="/reviews">Reviews</a>
        <a href="/contact">Contact</a>
        <a href="/privacy-policy">Privacy Policy</a>
      </nav>
      <main>
        <p>${escapeHtml(lead)}</p>
        <p>
          Orchestrix Labs provides AI automation, voice agents, and custom software development
          for real-world operations. This page is available without JavaScript; the full interactive
          experience loads when available.
        </p>
      </main>
    </div>`

  return html.replace(
    /<div id="root"><\/div>/i,
    `<div id="root">${shell}\n    </div>`
  )
}

function injectSsrMarkup(html, markup, path) {
  return html.replace(
    /<div id="root"><\/div>/i,
    () => `<div id="root" data-ssr="true" data-prerender-path="${escapeHtml(path)}">${markup}</div>`
  )
}

function injectHeadScripts(html, scripts) {
  if (!scripts) return html
  return html.replace(/<\/head>/i, () => `    ${scripts}
  </head>`)
}

function applyPageSeo(html, page, siteUrl, markup, headScripts) {
  const fullTitle = absoluteTitle(page.title)
  const fullUrl = `${siteUrl}${page.path === '/' ? '/' : page.path}`
  const image = page.image || `${siteUrl}/og-image.jpg`

  let out = html
  out = replaceTitle(out, fullTitle)
  out = replaceOrInsertMeta(out, { attr: 'name', key: 'description', content: page.description })
  out = replaceOrInsertMeta(out, {
    attr: 'name',
    key: 'robots',
    content: page.noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  })
  out = replaceCanonical(out, fullUrl)
  out = replaceOrInsertMeta(out, { attr: 'property', key: 'og:title', content: fullTitle })
  out = replaceOrInsertMeta(out, { attr: 'property', key: 'og:description', content: page.description })
  out = replaceOrInsertMeta(out, { attr: 'property', key: 'og:url', content: fullUrl })
  out = replaceOrInsertMeta(out, { attr: 'property', key: 'og:image', content: image })
  out = replaceOrInsertMeta(out, { attr: 'property', key: 'og:type', content: 'website' })
  out = replaceOrInsertMeta(out, { attr: 'name', key: 'twitter:title', content: fullTitle })
  out = replaceOrInsertMeta(out, { attr: 'name', key: 'twitter:description', content: page.description })
  out = replaceOrInsertMeta(out, { attr: 'name', key: 'twitter:image', content: image })
  out = markup ? injectSsrMarkup(out, markup, page.path) : injectRootShell(out, page)
  out = injectHeadScripts(out, headScripts)
  return out
}

function outputPathForRoute(routePath) {
  if (routePath === '/') return join(distDir, 'index.html')
  return join(distDir, routePath.replace(/^\//, ''), 'index.html')
}

async function loadPages() {
  const seoMod = await import(pathToFileURL(join(root, 'src/lib/seoPages.js')).href)
  const approvedMod = await import(
    pathToFileURL(join(root, 'src/data/portfolioApprovedProjects.js')).href
  )
  const siteMod = await import(pathToFileURL(join(root, 'src/lib/site.js')).href)

  const staticPages = seoMod.PUBLIC_SEO_PAGES
  // Only full case studies (hasCaseStudy) — not all 34 approved listing cards
  const caseStudies = (approvedMod.APPROVED_PUBLIC_PROJECTS || [])
    .filter((p) => p.publicationApproved === true && p.hasCaseStudy === true && p.slug)
    .map((p) => seoMod.caseStudySeoPage(p))
  // Approved card-only projects: real HTML with noindex in the first response (matches
  // PortfolioCaseStudy.jsx), so crawlers never see the homepage title/canonical for them.
  // Drafts and unapproved rows are never written, so their URLs return a real 404.
  const cardOnly = (approvedMod.APPROVED_PUBLIC_PROJECTS || [])
    .filter((p) => p.publicationApproved === true && p.hasCaseStudy !== true && p.slug)
    .map((p) => ({ ...seoMod.caseStudySeoPage(p), title: `${p.title} — Portfolio`, noindex: true }))

  return {
    siteUrl: siteMod.SITE.url,
    pages: [...staticPages, ...caseStudies, ...cardOnly],
  }
}

async function main() {
  if (!existsSync(indexPath)) {
    console.error('prerender-routes: dist/index.html missing — run vite build first')
    process.exit(1)
  }

  const template = existsSync(shellPath) ? readFileSync(shellPath, 'utf8') : readFileSync(indexPath, 'utf8')
  // The SPA shell only serves private routes (/dashboard, /staff): never indexable, no
  // homepage canonical. Pages built from the template set their own robots and canonical.
  let shell = replaceOrInsertMeta(template, { attr: 'name', key: 'robots', content: 'noindex, nofollow' })
  shell = shell.replace(/\s*<link[^>]*rel=["']canonical["'][^>]*>/i, '')
  writeFileSync(shellPath, shell, 'utf8')
  const { siteUrl, pages } = await loadPages()

  if (!existsSync(ssrEntry)) {
    console.error('prerender-routes: dist-ssr/entry-server.js missing — run the SSR build first')
    process.exit(1)
  }
  const { render } = await import(pathToFileURL(ssrEntry).href)

  let written = 0
  let fallbacks = 0
  for (const page of pages) {
    let markup = null
    let headScripts = ''
    try {
      const rendered = await render(page.path)
      markup = rendered.html
      headScripts = rendered.head
    } catch (err) {
      fallbacks += 1
      console.warn(`prerender-routes: SSR failed for ${page.path}, using text shell:`, err.message)
    }
    const html = applyPageSeo(template, page, siteUrl, markup, headScripts)
    const outPath = outputPathForRoute(page.path)
    mkdirSync(dirname(outPath), { recursive: true })
    writeFileSync(outPath, html, 'utf8')
    written += 1
  }

  // dist/404.html: Vercel serves it with a real 404 status for any path that matches no
  // file and no rewrite (vercel.json only rewrites /dashboard and /staff to the SPA shell).
  try {
    const rendered = await render('/404')
    let html = template
    html = replaceTitle(html, absoluteTitle('Page not found'))
    html = replaceOrInsertMeta(html, { attr: 'name', key: 'description', content: 'This page does not exist.' })
    html = replaceOrInsertMeta(html, { attr: 'name', key: 'robots', content: 'noindex, follow' })
    html = html.replace(/\s*<link[^>]*rel=["']canonical["'][^>]*>/i, '')
    html = injectSsrMarkup(html, rendered.html, '/404')
    writeFileSync(join(distDir, '404.html'), html, 'utf8')
    console.log('prerender-routes: wrote 404.html')
  } catch (err) {
    console.warn('prerender-routes: SSR failed for 404.html:', err.message)
    if (process.env.PRERENDER_STRICT === '1') process.exit(1)
  }

  console.log(`prerender-routes: wrote ${written} HTML files (static + case studies), ${fallbacks} text-shell fallbacks`)
  if (fallbacks > 0 && process.env.PRERENDER_STRICT === '1') process.exit(1)
}

main().catch((err) => {
  console.error('prerender-routes failed:', err)
  process.exit(1)
})
