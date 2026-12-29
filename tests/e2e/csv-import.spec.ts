import { expect, test } from '@playwright/test'

const cinA = 'L17110MH1973PLC019786'
const cinB = 'U72900TN2020PTC123456'

test('CSV-43 imports records at phone, tablet and desktop widths without overflow', async ({
  page,
}) => {
  for (const width of [320, 768, 1440]) {
    await page.setViewportSize({ width, height: 800 })
    await page.goto('/')
    const requests: string[] = []
    page.on('request', (request) => requests.push(request.url()))
    await page.getByRole('tab', { name: 'Import CSV' }).click()
    await page.getByLabel('Browse CSV').setInputFiles({
      name: 'mixed.csv',
      mimeType: 'text/csv',
      buffer: Buffer.from(
        `Company Name,Reference,City\nCompany A,${cinA},Mumbai\nCompany B,INVALID123,Delhi\nCompany C,,Pune\nCompany D,${cinA},Chennai`,
      ),
    })
    await expect(page.getByText('mixed.csv')).toBeVisible()
    await expect(page.getByLabel('Identification column')).toHaveValue('1')
    await expect(
      page.getByRole('cell', { name: 'Company A', exact: true }),
    ).toBeVisible()
    await page
      .getByLabel('Confirm the first row is headers before excluding it')
      .check()
    await page.getByRole('button', { name: 'Check IDs' }).click()
    await expect(page.getByRole('heading', { name: /Results/ })).toBeFocused()
    await expect(page.locator('table.results')).toContainText(
      'CSV column: Reference',
    )
    await expect(page.locator('table.results')).toContainText('Invalid')
    await expect(page.locator('table.results')).toContainText(
      'Repeat of line 2',
    )
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width)
    expect(requests.some((url) => url.includes('/api/registry'))).toBe(false)
  }
})

test('requires manual selection for old and current CIN columns', async ({
  page,
}) => {
  await page.goto('/')
  await page.getByRole('tab', { name: 'Import CSV' }).click()
  await page.getByLabel('Browse CSV').setInputFiles({
    name: 'history.csv',
    mimeType: 'text/csv',
    buffer: Buffer.from(`Previous CIN,Current CIN\n${cinA},${cinB}`),
  })
  await expect(page.getByText(/Multiple possible ID columns/)).toBeVisible()
  await expect(page.getByLabel('Identification column')).toHaveValue('')
  await page.getByLabel('Identification column').selectOption('1')
  await page.getByRole('button', { name: 'Check IDs' }).click()
  await expect(page.locator('table.results')).toContainText(cinB)
})

test('offers complementary CIN and LLPIN columns for explicit joint import', async ({
  page,
}) => {
  await page.goto('/')
  await page.getByRole('tab', { name: 'Import CSV' }).click()
  await page.getByLabel('Browse CSV').setInputFiles({
    name: 'both.csv',
    mimeType: 'text/csv',
    buffer: Buffer.from(
      `Company,CIN,LLPIN\nA,${cinA},\nB,,AAA-1234\nC,${cinB},`,
    ),
  })
  await expect(
    page.getByLabel('Import both CIN and LLPIN columns'),
  ).toBeVisible()
  await page.getByLabel('Import both CIN and LLPIN columns').check()
  await page.getByRole('button', { name: 'Check IDs' }).click()
  await expect(page.getByRole('heading', { name: /Results/ })).toBeFocused()
  await expect(page.locator('table.results')).toContainText('AAA-1234')
  await expect(page.locator('table.results')).toContainText(cinB)
})

test('keeps the first headerless record and downloads an illustrative sample', async ({
  page,
}) => {
  await page.goto('/')
  await page.getByRole('tab', { name: 'Import CSV' }).click()
  const download = page.waitForEvent('download')
  await page.getByRole('button', { name: 'Download sample CSV' }).click()
  expect((await download).suggestedFilename()).toBe('cin-checker-sample.csv')
  await page.getByLabel('Browse CSV').setInputFiles({
    name: 'headerless.csv',
    mimeType: 'text/csv',
    buffer: Buffer.from(`INVALID123\n${cinA}\nAAA-1234`),
  })
  await expect(
    page.getByLabel('First row contains column headers'),
  ).not.toBeChecked()
  await expect(page.getByText('INVALID123')).toBeVisible()
  await page.getByLabel('Identification column').selectOption('0')
  await page.getByRole('button', { name: 'Check IDs' }).click()
  await expect(page.getByRole('heading', { name: /Results/ })).toBeFocused()
  await expect(page.locator('table.results')).toContainText('INVALID123')
})
