import { test, expect } from '@playwright/test'

for (const width of [320, 768, 1440]) {
  test(`keyboard and design tokens at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: width === 320 ? 568 : 800 })
    await page.goto('/')
    const button = page.getByRole('button', { name: 'Check IDs' })
    await expect(button).toBeInViewport({ ratio: 1 })
    await expect(button).toHaveCSS('background-color', 'rgb(145, 63, 163)')
    await page.keyboard.press('Tab')
    const guide = page.getByRole('button', { name: 'Format guide' })
    await expect(guide).toBeFocused()
    await expect(guide).toHaveCSS('outline-width', '2px')
    await page.keyboard.press('Enter')
    await expect(page.getByRole('dialog')).toContainText('10,000 IDs')
    await page.keyboard.press('Escape')
    await expect(guide).toBeFocused()
    await page.keyboard.press('Tab')
    await expect(page.getByRole('tab', { name: 'Paste IDs' })).toBeFocused()
    await page.keyboard.press('Tab')
    await expect(page.getByRole('tab', { name: 'Import CSV' })).toBeFocused()
    await page.keyboard.press('Tab')
    await expect(
      page.getByRole('button', { name: 'Try sample data' }),
    ).toBeFocused()
    await page.keyboard.press('Enter')
    await expect(page.getByRole('textbox')).toBeFocused()
    await page.keyboard.press('Tab')
    await expect(page.getByRole('button', { name: 'Clear' })).toBeFocused()
    await page.keyboard.press('Tab')
    await expect(button).toBeFocused()
    await page.keyboard.press('Enter')
    await expect(page.getByRole('status')).toContainText('Line 4')
    const results = page.getByRole('heading', { name: /Results/ })
    await expect(results).toBeFocused()
    await expect(results).toHaveCSS('outline-width', '2px')
    await page.keyboard.press('Tab')
    await expect(page.getByRole('link', { name: 'Edit IDs' })).toBeFocused()
    await page.keyboard.press('Tab')
    await expect(page.getByRole('searchbox')).toBeFocused()
    await page.getByRole('button', { name: 'Details for line 1' }).click()
    await expect(
      page.locator('dd').getByText('056386', { exact: true }),
    ).toBeVisible()
    await page.getByRole('button', { name: 'Details for line 2' }).click()
    await expect(
      page.locator('dt').filter({ hasText: /^Serial number/ }),
    ).toBeVisible()
    const controls = page.getByRole('button', { name: 'Details for line 2' })
    expect(
      await controls.evaluate((button) => {
        const box = button.getBoundingClientRect()
        return box.left >= 0 && box.right <= innerWidth && box.height >= 44
      }),
    ).toBe(true)
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width)
    await page.getByRole('button', { name: 'Clear' }).click()
    await expect(page.getByRole('textbox')).toHaveValue('')
  })
}

test('checks a large mixed batch locally and resets feedback on edit', async ({
  page,
}) => {
  await page.goto('/')
  const requests: string[] = []
  page.on('request', (request) => requests.push(request.url()))
  const input = page.getByRole('textbox')
  await input.fill('AAA-1234\nreplace\nL17110MH1973PLC019786')
  await input.evaluate((area: HTMLTextAreaElement) => {
    area.setSelectionRange(9, 16)
    const clipboardData = new DataTransfer()
    clipboardData.setData(
      'text/plain',
      'AAA-1234\r\nL17110MH1973PLC019786\r\n'.repeat(4999).trimEnd(),
    )
    area.dispatchEvent(
      new ClipboardEvent('paste', {
        clipboardData,
        bubbles: true,
        cancelable: true,
      }),
    )
  })
  await expect(page.getByText('10,000 lines')).toBeVisible()
  await page.getByRole('button', { name: 'Check IDs' }).click()
  await expect(page.getByRole('status')).toContainText('10000 valid, 0 invalid')
  await expect(
    page.getByRole('button', { name: /Details for line/ }),
  ).toHaveCount(25)
  await page.getByLabel('Page', { exact: true }).selectOption('400')
  await expect(
    page.getByRole('button', { name: 'Details for line 10000' }),
  ).toBeVisible()
  await page.getByRole('button', { name: 'Previous page' }).click()
  await page.getByRole('button', { name: 'Next page' }).click()
  await expect(page.getByRole('button', { name: 'Next page' })).toBeDisabled()
  await page.getByRole('button', { name: 'Clear' }).click()
  await expect(page.getByRole('status')).toBeEmpty()
  expect(requests).toEqual([])
})
