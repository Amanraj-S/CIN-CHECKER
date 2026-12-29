import { test, expect } from '@playwright/test'
import { samples } from '../../shared/registry'

test('only sends the selected sample and ignores stale fixture results', async ({
  page,
}) => {
  await page.goto('/')
  const calls: unknown[] = []
  let finish!: () => void
  const wait = new Promise<void>((resolve) => {
    finish = resolve
  })
  await page.route('**/api/registry', async (route) => {
    const body = route.request().postDataJSON()
    calls.push(body)
    if (body.id === 'U22211PN1872PTC000006') {
      await route.fulfill({ json: { state: 'unsupported' } })
      return
    }
    if (calls.length === 2) await wait
    await route.fulfill({
      json: { state: 'found', name: '<em>Test fixture</em>', status: 'Active' },
    })
  })
  const click = (name: string) =>
    page.getByRole('button', { name, exact: true }).click()
  await click('Try sample data')
  await click('Check IDs')
  await click('Details for line 3')
  await click('Check Registry')
  await expect(
    page.getByText(/Not present in FileSure sandbox data/),
  ).toBeVisible()
  await click('Details for line 2')
  expect(calls).toEqual([{ id: 'U22211PN1872PTC000006' }])
  await click('Check Registry')
  await expect(
    page.getByRole('button', { name: 'Check Registry' }),
  ).toBeDisabled()
  await expect
    .poll(() => calls)
    .toEqual([{ id: 'U22211PN1872PTC000006' }, { id: samples[1] }])
  await click('Clear')
  await click('Try sample data')
  await click('Check IDs')
  await click('Details for line 1')
  finish()
  await expect(page.getByText('Not checked.')).toBeVisible()
  await click('Check Registry')
  await expect(page.getByText('<em>Test fixture</em>')).toBeVisible()
  expect(calls).toEqual([
    { id: 'U22211PN1872PTC000006' },
    { id: samples[1] },
    { id: samples[0] },
  ])
})

test('local dev route reports an invalid test configuration without contacting FileSure', async ({
  page,
}) => {
  await page.goto('http://127.0.0.1:4175')
  for (const name of [
    'Try sample data',
    'Check IDs',
    'Details for line 1',
    'Check Registry',
  ]) {
    await page.getByRole('button', { name, exact: true }).click()
  }
  await expect(page.getByText(/Configuration unavailable/)).toBeVisible()
})

test('checks a valid CIN from the supplied sandbox list', async ({ page }) => {
  await page.goto('/')
  await page.route('**/api/registry', (route) =>
    route.fulfill({ json: { state: 'found', name: 'Fixture company' } }),
  )
  await page
    .getByRole('textbox', { name: 'Enter IDs' })
    .fill('U74110KA2016PTC120161')
  await page.getByRole('button', { name: 'Check IDs' }).click()
  await page.getByRole('button', { name: 'Details for line 1' }).click()
  await page.getByRole('button', { name: 'Check Registry' }).click()
  await expect(page.getByText('Fixture company')).toBeVisible()
})
