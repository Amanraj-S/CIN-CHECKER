import { entityLabel, formatLabel } from './results'
import type { BatchRow } from './types'

function cell(value: string | number) {
  const text = String(value)
  // Spreadsheet programs may interpret a quoted field as a formula.
  const unsafe = /^[\s\p{Cc}\p{Cf}]*[=+@＝＋＠－-]|^ *[\p{Cc}]/u.test(text)
  return '"' + (unsafe ? "'" : '') + text.replaceAll('"', '""') + '"'
}

export function createCsv(rows: BatchRow[]) {
  const lines = [
    [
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
    ]
      .map(cell)
      .join(','),
  ]
  for (const row of rows) {
    const data = row.details
    const cin = data?.kind === 'CIN' ? data : null
    const llp = data?.kind === 'LLPIN' ? data : null
    lines.push(
      [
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
      ]
        .map((value) => cell(value ?? ''))
        .join(','),
    )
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
