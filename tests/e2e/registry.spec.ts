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
    calls.push(route.request().postDataJSON())
    if (calls.length === 1) await wait
    await route.fulfill({
      json: { state: 'found', name: '<em>Test fixture</em>', status: 'Active' },
    })
  })
  const click = (name: string) =>
    page.getByRole('button', { name, exact: true }).click()
  await click('Try sample data')
  await click('Check IDs')
  await click('Details for line 3')
  await expect(page.getByText(/Unsupported sandbox/)).toBeVisible()
  await click('Details for line 2')
  expect(calls).toEqual([])
  await click('Check Registry')
  await expect(
    page.getByRole('button', { name: 'Check Registry' }),
  ).toBeDisabled()
  await expect.poll(() => calls).toEqual([{ id: samples[1] }])
  await click('Clear')
  await click('Try sample data')
  await click('Check IDs')
  await click('Details for line 1')
  finish()
  await expect(page.getByText('Not checked.')).toBeVisible()
  await click('Check Registry')
  await expect(page.getByText('<em>Test fixture</em>')).toBeVisible()
  expect(calls).toEqual([{ id: samples[1] }, { id: samples[0] }])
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
