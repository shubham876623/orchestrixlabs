import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import App from './App'
import './index.css'

const container = document.getElementById('root')
const app = (
  <React.StrictMode>
    <HelmetProvider prioritizeSeoTags>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </HelmetProvider>
  </React.StrictMode>
)

// Public routes ship server-rendered markup (scripts/prerender-routes.mjs): hydrate it
// so the page never blanks or shifts. Anything else (dashboard, dev server, and 404.html,
// which is served for many different URLs) renders fresh.
const normalize = (p) => (p || '').replace(/\/+$/, '') || '/'
const prerenderedHere =
  container.dataset.ssr === 'true' && normalize(container.dataset.prerenderPath) === normalize(window.location.pathname)
if (prerenderedHere) {
  ReactDOM.hydrateRoot(container, app)
} else {
  ReactDOM.createRoot(container).render(app)
}
