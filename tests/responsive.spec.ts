import { expect, test } from '@playwright/test'

const pages = [
  '/',
  '/shop',
  '/collections',
  '/story',
  '/contact',
  '/faq',
  '/shipping',
  '/cart',
]

for (const route of pages) {
  test(`no horizontal overflow on ${route}`, async ({ page }) => {
    await page.goto(route, { waitUntil: 'domcontentloaded' })
    await expect(page.locator('body')).toBeVisible()

    const dimensions = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      document: document.documentElement.scrollWidth,
      body: document.body.scrollWidth,
    }))

    expect(
      dimensions.document,
      `document overflow at viewport ${dimensions.viewport}px (body ${dimensions.body}px)`,
    ).toBeLessThanOrEqual(dimensions.viewport + 1)
  })
}

test('mobile navigation opens and closes at 390px', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'mobile-390', 'Mobile menu interaction is specific to the mobile viewport.')

  await page.goto('/', { waitUntil: 'domcontentloaded' })
  const menuButton = page.getByRole('button', { name: /open account and navigation menu/i })
  await expect(menuButton).toBeVisible()
  await menuButton.click()
  await expect(page.getByRole('button', { name: /close navigation menu/i })).toHaveAttribute('aria-expanded', 'true')
  await expect(page.locator('#primary-navigation')).toBeVisible()
  await page.locator('#primary-navigation').getByRole('link', { name: 'SHOP' }).click()
  await expect(page).toHaveURL(/\/shop$/)
})
