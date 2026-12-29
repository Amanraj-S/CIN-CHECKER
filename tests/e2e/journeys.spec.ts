import { expect, test } from '@playwright/test'

test('recovers from empty and invalid input, then clears the checked batch', async ({
  page,
}) => {
  await page.goto('/')
  const input = page.getByRole('textbox', { name: 'Enter IDs' })
  const check = page.getByRole('button', { name: 'Check IDs' })
  await check.click()
  await expect(input).toBeFocused()
  await expect(page.getByRole('status')).toContainText('Enter at least one')

  await input.fill('  \nAAA1234\r\nL17110MH1973PLC019786  ')
  await check.click()
  await expect(page.getByRole('status')).toContainText('Line 2')
  await expect(page.getByRole('table')).toContainText('Line 3')
  await input.fill('AAA-1234')
  await check.click()
  await expect(page.getByRole('status')).toContainText('1 valid, 0 invalid')
  await page.getByRole('button', { name: 'Clear' }).click()
  await expect(input).toHaveValue('')
  await expect(page.getByRole('status')).toBeEmpty()
  await expect(page.getByRole('table')).toHaveCount(0)
})

test('copies the normalized identifier through the row action', async ({
  context,
  page,
}) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.goto('/')
  await page.getByRole('textbox').fill(' aaa-0001 ')
  await page.getByRole('button', { name: 'Check IDs' }).click()
  await page.getByRole('button', { name: 'Copy ID on line 1' }).click()
  await expect(page.getByText('Copied')).toBeVisible()
  await expect(
    page.evaluate(() => navigator.clipboard.readText()),
  ).resolves.toBe('AAA-0001')
})
