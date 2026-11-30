import { test, expect } from '@playwright/test'

const SLUGS = [
  'voice-ai-agents',
  'ai-agents-rag',
  'full-stack-development',
  'web-scraping-data-pipelines',
  'workflow-automation',
]

test.describe('Service pages', () => {
  for (const slug of SLUGS) {
    test(`/services/${slug} renders content, case studies and FAQ`, async ({ page }) => {
      await page.goto(`/services/${slug}`)
      await expect(page.locator('h1')).toHaveCount(1)
      await expect(page.getByRole('heading', { name: 'What we build' })).toBeVisible()
      await expect(page.getByRole('heading', { name: 'Common questions' })).toBeVisible()
      await expect(page.locator(`link[rel="canonical"][href$="/services/${slug}"]`)).toHaveCount(1)
      await expect(page.locator('article').first()).toBeVisible()
    })
  }

  test('services overview links to each detail page', async ({ page }) => {
    await page.goto('/services')
    for (const slug of SLUGS) {
      await expect(page.locator(`a[href="/services/${slug}"]`).first()).toBeAttached()
    }
  })

  test('unknown service slug shows a noindex not-found page', async ({ page }) => {
    await page.goto('/services/not-a-service')
    await expect(page).toHaveURL(/\/services\/not-a-service$/)
    await expect(page.getByRole('heading', { level: 1, name: 'Page not found' })).toBeVisible()
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/)
  })

  test('unknown route shows the not-found page instead of the homepage', async ({ page }) => {
    await page.goto('/this-page-does-not-exist')
    await expect(page.getByRole('heading', { level: 1, name: 'Page not found' })).toBeVisible()
    await expect(page.getByRole('link', { name: /back to the homepage/i })).toHaveAttribute('href', '/')
  })
})

test.describe('Keyword landing pages', () => {
  for (const [path, h1] of [
    ['/ai-automation-agency-india', /AI automation agency in India/],
    ['/ai-development-company-chandigarh', /AI development company in Chandigarh and Mohali/],
    ['/hubspot-automation-services', /HubSpot automation and integration services/],
    ['/twilio-synthflow-voice-ai-development', /Twilio and SynthFlow voice AI agent development/],
    ['/ai-phone-ordering-for-restaurants', /AI phone ordering for restaurants/],
  ] as const) {
    test(`${path} renders with one H1, services, case studies and FAQ`, async ({ page }) => {
      await page.goto(path)
      await expect(page.locator('h1')).toHaveCount(1)
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(h1)
      await expect(page.locator('a[href^="/services/"]').first()).toBeVisible()
      await expect(page.locator('a[href^="/portfolio/"]').first()).toBeAttached()
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /^index/)
      await expect(page.locator(`link[rel="canonical"]`)).toHaveAttribute('href', `https://orchestrixlabs.com${path}`)
    })
  }

  test('footer links to both landing pages', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('footer a[href="/ai-automation-agency-india"]')).toBeAttached()
    await expect(page.locator('footer a[href="/ai-development-company-chandigarh"]')).toBeAttached()
  })
})

test.describe('Guides', () => {
  test('index lists guides and links into each article', async ({ page }) => {
    await page.goto('/guides')
    await expect(page.getByRole('heading', { level: 1, name: 'Guides' })).toBeVisible()
    await page.getByRole('link', { name: /n8n vs Zapier/i }).click()
    await expect(page).toHaveURL(/\/guides\/n8n-vs-zapier$/)
    await expect(page.locator('h1')).toHaveCount(1)
    await expect(page.getByRole('heading', { name: 'Sources' })).toBeVisible()
    await expect(page.locator('a[href="/services/workflow-automation"]').first()).toBeVisible()
  })

  test('service page links to its guide and keyword pages', async ({ page }) => {
    await page.goto('/services/voice-ai-agents')
    await expect(page.locator('a[href="/guides/ai-voice-agent-cost"]')).toBeAttached()
    await expect(page.locator('a[href="/ai-phone-ordering-for-restaurants"]')).toBeAttached()
  })

  test('unknown guide shows not-found', async ({ page }) => {
    await page.goto('/guides/does-not-exist')
    await expect(page.getByRole('heading', { level: 1, name: 'Page not found' })).toBeVisible()
  })
})

test.describe('Contact buttons', () => {
  test('WhatsApp and call buttons link to the team number', async ({ page }) => {
    await page.goto('/services/voice-ai-agents')
    const wa = page.getByRole('link', { name: /chat on whatsapp/i })
    await expect(wa).toBeVisible()
    const href = await wa.getAttribute('href')
    expect(href).toMatch(/^https:\/\/wa\.me\/919762301655\?text=/)
    expect(decodeURIComponent(href!.split('text=')[1])).toContain('/services/voice-ai-agents')
  })

  test('phone button shows the number with Call and Copy, and closes on Escape', async ({ page }) => {
    await page.goto('/services/voice-ai-agents')
    await page.getByRole('button', { name: /phone: \+91 97623 01655/i }).click()
    const card = page.getByRole('dialog', { name: 'Phone number' })
    await expect(card).toBeVisible()
    await expect(card).toContainText('+91 97623 01655')
    await expect(card.getByRole('link', { name: 'Call' })).toHaveAttribute('href', 'tel:+919762301655')
    await expect(card.getByRole('button', { name: /copy/i })).toBeVisible()
    await expect(card).toBeInViewport({ ratio: 1 })
    await page.keyboard.press('Escape')
    await expect(card).toBeHidden()
  })

  test('open chat panel does not cover the launcher while the cookie bar is shown', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('button', { name: /ask a question/i }).click()
    const panel = await page.getByRole('dialog', { name: 'Ask Orchestrix Labs' }).boundingBox()
    const launcher = await page.getByRole('button', { name: /^close$/i }).boundingBox()
    expect(panel!.y + panel!.height).toBeLessThanOrEqual(launcher!.y)
    await expect(page.getByRole('button', { name: 'Send' })).toBeInViewport()
  })
})
