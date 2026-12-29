import { entityLabel, formatLabel } from './results'
import type { BatchRow } from './types'

function cell(value: string | number) {
  const text = String(value)
  // Spreadsheet programs may interpret a quoted field as a formula.
  const unsafe = /^[\s\p{Cc}\p{Cf}]*[=+@＝＋＠－-]|^ *[\p{Cc}]/u.test(text)
  return '"' + (unsafe ? "'" : '') + text.replaceAll('"', '""') + '"'
}

export function createCsv(rows: BatchRow[]) {
  const headers = [
    'Line',
    'Original input',
    'Identifier',
    'Format',
    'Repeat of line',
    'Issues',
    'Entity',
    'Listing',
    'Industry code',
    'State code',
    'State or region',
    'Year',
    'Company type code',
    'Company type',
    'Registration number',
    'LLPIN prefix',
    'LLPIN serial',
    'Source CSV record',
    'Source CSV column',
    'Source CSV column position',
  ]
  const values = rows.map((row) => {
    const data = row.details
    const cin = data?.kind === 'CIN' ? data : null
    const llp = data?.kind === 'LLPIN' ? data : null
    return [
      row.line,
      row.raw,
      row.normalized,
      formatLabel(row.valid),
      row.duplicateOf ?? '',
      row.issues.map((issue) => issue.message).join(' | '),
      entityLabel(row),
      cin?.listing,
      cin?.industry,
      cin?.state.code,
      cin?.state.label,
      cin?.year,
      cin?.companyType.code,
      cin?.companyType.label,
      cin?.registration,
      llp?.prefix,
      llp?.serial,
      row.source?.record ?? '',
      row.source?.columnName ?? '',
      row.source ? row.source.column + 1 : '',
    ]
  })

  // Select columns once per export so every row lines up with its header.
  const columns = headers.flatMap((header, index) => {
    if (header === 'Original input')
      return rows.some((row) => row.raw !== row.normalized) ? [index] : []
    if (['Line', 'Identifier', 'Format', 'Entity'].includes(header))
      return [index]
    return values.some((record) => {
      const value = record[index]
      return value != null && value !== ''
    })
      ? [index]
      : []
  })
  const lines = [columns.map((index) => cell(headers[index]!)).join(',')]
  for (const record of values) {
    lines.push(columns.map((index) => cell(record[index] ?? '')).join(','))
  }
  return lines.join('\r\n') + '\r\n'
}

export function downloadCsv(rows: BatchRow[]) {
  const blob = new Blob(['\uFEFF', createCsv(rows)], {
    type: 'text/csv;charset=utf-8',
  })
  const link = document.createElement('a')
  link.download = 'cin-checker-results.csv'
  link.href = URL.createObjectURL(blob)
  try {
    link.click()
  } finally {
    // Allow the browser to start the download before releasing the file.
    setTimeout(() => URL.revokeObjectURL(link.href), 1000)
  }
}
