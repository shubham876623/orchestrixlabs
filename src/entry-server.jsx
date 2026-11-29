/**
 * Build-time server render for public routes (used by scripts/prerender-routes.mjs).
 * Produces the same markup the browser renders, so crawlers read the full page and
 * main.jsx can hydrate it instead of replacing it.
 */
import { renderToPipeableStream } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'
import { HelmetProvider } from 'react-helmet-async'
import { Writable } from 'node:stream'
import App from './App'

/** Resolves { html, head }: head holds the page's JSON-LD script tags from SEOHead. */
export function render(url) {
  const helmetContext = {}
  return new Promise((resolve, reject) => {
    let html = ''
    const sink = new Writable({
      write(chunk, _enc, cb) {
        html += chunk.toString()
        cb()
      },
      final(cb) {
        const { helmet } = helmetContext
        // SEOHead uses prioritizeSeoTags, which files JSON-LD under `priority`; keep only
        // those scripts (title/meta/canonical are written by prerender-routes from seoPages).
        const tags = helmet ? `${helmet.priority.toString()}${helmet.script.toString()}` : ''
        const jsonLd = tags.match(/<script[^>]*application\/ld\+json[^>]*>[\s\S]*?<\/script>/g) || []
        resolve({ html, head: jsonLd.join('\n    ') })
        cb()
      },
    })

    const { pipe, abort } = renderToPipeableStream(
      <HelmetProvider context={helmetContext}>
        <StaticRouter location={url}>
          <App />
        </StaticRouter>
      </HelmetProvider>,
      {
        onAllReady() {
          pipe(sink)
        },
        onShellError: reject,
        onError(err) {
          reject(err)
        },
      }
    )
    setTimeout(() => abort(new Error(`SSR timeout for ${url}`)), 15000)
  })
}
