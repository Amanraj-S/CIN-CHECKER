import { afterEach, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { App } from '../src/App'
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

function submit(text: string) {
  render(<App />)
  const input = screen.getByRole('textbox')
  fireEvent.change(input, { target: { value: text } })
  fireEvent.click(screen.getByRole('button', { name: 'Check IDs' }))
  return input
}
function details(line: number) {
  fireEvent.click(
    screen.getByRole('button', { name: 'Details for line ' + line }),
  )
}

it('shows normalized and raw CIN, repeat origin and six fields', () => {
  const input = submit(' l17110mh1973plc019786 \n\nL17110MH1973PLC019786')
  expect(screen.getByText('Repeat of line 1')).toBeTruthy()
  details(1)
  for (const value of [
    'Listed',
    '17110',
    'Maharashtra',
    'MH',
    '1973',
    'Public limited',
    'PLC',
    '019786',
  ])
    expect(
      screen.getByText(value, { selector: 'dd code, dd span' }),
    ).toBeTruthy()
  expect(screen.getByText('l17110mh1973plc019786').textContent).toBe(
    ' l17110mh1973plc019786 ',
  )
  details(1)
  expect(screen.queryByText('019786', { selector: 'dd code' })).toBeNull()
  details(3)
  fireEvent.change(input, { target: { value: 'AAA-1234' } })
  expect(screen.queryByRole('table')).toBeNull()
})

it('explains LLP limits and shows warnings with original codes', () => {
  submit('AAA-0001\nU01100ZZ2020XYZ000001')
  details(1)
  expect(screen.getByText('0001', { selector: 'dd code' })).toBeTruthy()
  details(2)
  expect(screen.getByText('ZZ')).toBeTruthy()
  expect(screen.getByText('XYZ')).toBeTruthy()
})

it('reports every field error and keeps hostile originals inert', () => {
  submit('X17A10M1197ZP2C01978B\n<img src=x>')
  details(1)
  expect(
    screen.getAllByRole('heading', { name: /^Invalid (?!format)/ }),
  ).toHaveLength(6)
  details(2)
  expect(screen.getByText('<img src=x>')).toBeTruthy()
  expect(document.querySelector('img')).toBeNull()
})

it.each([true, false])('handles clipboard permission %s', async (allowed) => {
  const writeText = vi.fn(async () => {
    if (!allowed) throw Error('denied')
  })
  vi.stubGlobal('navigator', { clipboard: { writeText } })
  submit(' aaa-0001 ')
  fireEvent.click(screen.getByRole('button', { name: 'Copy ID on line 1' }))
  expect(
    await screen.findByText(allowed ? 'Copied' : /Copy failed/),
  ).toBeTruthy()
  expect(writeText).toHaveBeenCalledWith('AAA-0001')
})
