import { test, expect } from '@playwright/test'

for (const width of [320, 768, 1440]) {
  test(`keyboard and design tokens at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 })
    await page.goto('/')
    const button = page.getByRole('button', { name: 'Show colours' })
    await expect(button).toHaveCSS('background-color', 'rgb(109, 40, 217)')
    await page.keyboard.press('Tab')
    await expect(button).toBeFocused()
    await expect(button).toHaveCSS('outline-width', '2px')
    await page.keyboard.press('Enter')
    await expect(page.getByText('Success')).toBeVisible()
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width)
    await page.keyboard.press('Space')
    await expect(button).toBeVisible()
  })
}
