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

  test('unknown service slug redirects to /services', async ({ page }) => {
    await page.goto('/services/not-a-service')
    await expect(page).toHaveURL(/\/services$/)
  })
})
