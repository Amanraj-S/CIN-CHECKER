import { expect, test } from '@playwright/test'
import { readFile } from 'node:fs/promises'

test('filters across pages and downloads all matches locally', async ({
  page,
}) => {
  await page.goto('/')
  await page
    .getByRole('textbox')
    .fill('AAA-0001\nBBB-0002\n'.repeat(30) + 'bad')
  await page.getByRole('button', { name: 'Check IDs' }).click()
  const requests: string[] = []
  page.on('request', (request) => requests.push(request.url()))
  await page.getByLabel('Page', { exact: true }).selectOption('3')
  const search = page.getByRole('searchbox')
  await search.fill('aaa')
  await expect(search).toBeFocused()
  await expect(page.getByLabel('Page', { exact: true })).toHaveValue('1')
  await page
    .getByRole('combobox', { name: 'Duplicates' })
    .selectOption('Repeats only')
  await expect(page.getByText('29 of 61 results')).toBeVisible()
  const save = page.getByRole('button', { name: 'Export CSV' })
  const download = page.waitForEvent('download')
  await save.click()
  const file = await download
  const content = await readFile(await file.path(), 'utf8')
  expect(content.split('\r\n')).toHaveLength(31)
  expect(content).toContain('"59","AAA-0001","AAA-0001","Valid format","1"')
  expect(content).not.toContain('BBB-0002')
  await page.getByRole('combobox', { name: 'Format' }).selectOption('Invalid')
  await expect(save).toBeDisabled()
  await expect(page.getByText(/No matches/)).toBeVisible()
  await page.getByRole('button', { name: 'Reset filters' }).click()
  await expect(page.getByText('61 of 61 results')).toBeVisible()
  expect(requests).toEqual([])
})

test('preview sends restrictive security headers', async ({ page }) => {
  const response = await page.goto('/')
  expect(response?.headers()['content-security-policy']).toContain(
    "object-src 'none'",
  )
  expect(response?.headers()['x-content-type-options']).toBe('nosniff')
  expect(response?.headers()['referrer-policy']).toBe(
    'strict-origin-when-cross-origin',
  )
  expect(response?.headers()['permissions-policy']).toContain('camera=()')
  expect(response?.headers()['x-frame-options']).toBe('DENY')
})
