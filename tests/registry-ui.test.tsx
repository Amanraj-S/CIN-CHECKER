import { afterEach, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { Registry, RegistryProvider } from '../src/components/Registry'
import { samples } from '../shared/registry'

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function show() {
  render(
    <RegistryProvider>
      <Registry id={samples[0]} />
      <Registry id={samples[0]} />
    </RegistryProvider>,
  )
  return screen.getAllByRole('button')
}
it.each([
  ['missing', /Record not found/],
  ['limited', /Rate limited/],
  ['timeout', /Request timeout/],
  ['unavailable', /Service unavailable/],
  ['configuration', /Configuration unavailable/],
  ['unsupported', /Unsupported sandbox/],
  ['found', /Service unavailable/],
] as const)('explains %s with no fabricated record', async (state, message) => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue(Response.json({ state })))
  fireEvent.click(show()[0]!)
  expect(await screen.findAllByText(message)).toHaveLength(2)
})
it('shares a single pending request and result for duplicate rows', async () => {
  const send = vi
    .fn()
    .mockResolvedValue(Response.json({ state: 'found', name: 'Fixture' }))
  vi.stubGlobal('fetch', send)
  const buttons = show()
  fireEvent.click(buttons[0]!)
  fireEvent.click(buttons[1]!)
  expect(await screen.findAllByText('Fixture')).toHaveLength(2)
  expect(send).toHaveBeenCalledTimes(1)
})
