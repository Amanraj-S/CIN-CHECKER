import { afterEach, expect, it, vi } from 'vitest'
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react'
import { App } from '../src/App'

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

function openCsv() {
  render(<App />)
  fireEvent.click(screen.getByRole('tab', { name: 'Import CSV' }))
  return screen.getByLabelText('Browse CSV') as HTMLInputElement
}

async function upload(
  input: HTMLInputElement,
  contents: string,
  name = 'records.csv',
) {
  const file = new File([contents], name, { type: 'text/csv' })
  Object.defineProperty(file, 'arrayBuffer', {
    value: async () => new TextEncoder().encode(contents).buffer,
  })
  fireEvent.change(input, {
    target: { files: [file] },
  })
  await waitFor(() =>
    expect(screen.queryByText('Reading CSV locally…')).toBeNull(),
  )
}

it('CSV-36 and CSV-37 manually selects and changes an ambiguous ID column', async () => {
  const input = openCsv()
  await upload(
    input,
    `Previous CIN,Current CIN\nL17110MH1973PLC019786,U72900TN2020PTC123456`,
  )
  expect(screen.getByText(/Multiple possible ID columns/)).toBeTruthy()
  const choice = screen.getByLabelText(
    'Identification column',
  ) as HTMLSelectElement
  fireEvent.change(choice, { target: { value: '0' } })
  expect(choice.value).toBe('0')
  fireEvent.change(choice, { target: { value: '1' } })
  expect(choice.value).toBe('1')
})

it('CSV-38 replaces and removes an uploaded file', async () => {
  const input = openCsv()
  await upload(input, `CIN\nL17110MH1973PLC019786`)
  await upload(
    screen.getByLabelText('Replace CSV') as HTMLInputElement,
    `LLPIN\nAAA-1234`,
    'replacement.csv',
  )
  expect(screen.getByText('replacement.csv')).toBeTruthy()
  fireEvent.click(screen.getByRole('button', { name: 'Remove file' }))
  expect(screen.queryByText('replacement.csv')).toBeNull()
  expect(screen.getByRole('button', { name: 'Browse CSV' })).toBeTruthy()
})

it('CSV-30 rejects unsupported file types without parsing them', async () => {
  const input = openCsv()
  await upload(input, 'not a workbook', 'records.xlsx')
  expect(screen.getByRole('status').textContent).toContain(
    'Please upload a CSV file',
  )
})

it('CSV-31 rejects files larger than 5 MB', async () => {
  const input = openCsv()
  const big = new File(['x'.repeat(5 * 1024 * 1024 + 1)], 'too-big.csv')
  fireEvent.change(input, { target: { files: [big] } })
  expect(
    await screen.findByText('This file exceeds the 5 MB upload limit.'),
  ).toBeTruthy()
})

it('CSV-39 treats cancelled file selection as no change', () => {
  const input = openCsv()
  fireEvent.change(input, { target: { files: [] } })
  expect(screen.getByRole('button', { name: 'Browse CSV' })).toBeTruthy()
})

it('CSV-40 preserves pasted input when switching methods', () => {
  render(<App />)
  const text = screen.getByRole('textbox', { name: 'Enter IDs' })
  fireEvent.change(text, { target: { value: 'AAA-1234' } })
  fireEvent.click(screen.getByRole('tab', { name: 'Import CSV' }))
  fireEvent.click(screen.getByRole('tab', { name: 'Paste IDs' }))
  expect(screen.getByRole('textbox', { name: 'Enter IDs' })).toHaveProperty(
    'value',
    'AAA-1234',
  )
})

it('CSV-42 validates locally and does not contact the registry automatically', async () => {
  const request = vi
    .spyOn(window, 'fetch')
    .mockResolvedValue(new Response('{}'))
  const input = openCsv()
  await upload(input, `CIN\nL17110MH1973PLC019786\nINVALID123`)
  fireEvent.change(screen.getByLabelText('Identification column'), {
    target: { value: '0' },
  })
  fireEvent.click(screen.getByRole('button', { name: 'Check IDs' }))
  expect(await screen.findByRole('heading', { name: /Results/ })).toBeTruthy()
  expect(request).not.toHaveBeenCalled()
})

it('CSV-48 allows the first row to be restored to data after the header toggle', async () => {
  const input = openCsv()
  await upload(input, `L17110MH1973PLC019786\nAAA-1234`)
  expect(
    screen.getByLabelText('First row contains column headers'),
  ).toHaveProperty('checked', false)
  fireEvent.click(screen.getByLabelText('First row contains column headers'))
  expect(
    screen.getByLabelText('First row contains column headers'),
  ).toHaveProperty('checked', true)
  fireEvent.click(screen.getByLabelText('First row contains column headers'))
  expect(screen.getAllByText('L17110MH1973PLC019786').length).toBeGreaterThan(0)
})

it('CSV-50 exports CSV source information after checking imported IDs', async () => {
  const input = openCsv()
  await upload(input, `Company,CIN\nA,L17110MH1973PLC019786`)
  fireEvent.change(screen.getByLabelText('Identification column'), {
    target: { value: '1' },
  })
  fireEvent.click(screen.getByRole('button', { name: 'Check IDs' }))
  await screen.findByRole('heading', { name: /Results/ })
  expect(
    screen.getByRole('table', { name: 'Format results by input line' })
      .textContent,
  ).toContain('CSV column: CIN')
})
