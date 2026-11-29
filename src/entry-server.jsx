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

export function render(url) {
  return new Promise((resolve, reject) => {
    let html = ''
    const sink = new Writable({
      write(chunk, _enc, cb) {
        html += chunk.toString()
        cb()
      },
      final(cb) {
        resolve(html)
        cb()
      },
    })

    const { pipe, abort } = renderToPipeableStream(
      <HelmetProvider context={{}}>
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
