import { useRef, useState } from 'react'
import { ArrowRight, FileDown, FileUp, LockKeyhole, X } from 'lucide-react'
import {
  csvLimits,
  detectHeaderRow,
  detectIdentifierColumns,
  extractCsvBatch,
  parseCsv,
  type CsvTable,
  type Detection,
} from '../domain/csv-import'
import type { Batch } from '../domain/batch'
import { Button } from './Button'

type Dataset = {
  file: File
  table: CsvTable
  headerPresent: boolean
  selected: number[]
  manuallySelected: boolean
  headerConfirmed: boolean
  uncertainHeader: boolean
}

function headerNames(table: CsvTable, hasHeader: boolean) {
  const first = hasHeader ? (table.records[0] ?? []) : []
  const width = Math.max(
    first.length,
    ...table.records.map((row) => row.length),
    0,
  )
  return Array.from(
    { length: width },
    (_, index) =>
      first[index]?.trim() || `Column ${String.fromCharCode(65 + index)}`,
  )
}

function detectionFor(dataset: Dataset, headers: string[]): Detection {
  return detectIdentifierColumns(
    dataset.headerPresent
      ? dataset.table.records.slice(1)
      : dataset.table.records,
    headers,
  )
}

function sizeLabel(bytes: number) {
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
}

const sample = [
  ['Company name', 'City', 'CIN/LLPIN'],
  ['Illustrative Company A', 'Mumbai', 'L17110MH1973PLC019786'],
  ['Illustrative Company B', 'Chennai', 'AAA-1234'],
  ['Illustrative Company C', 'Delhi', 'INVALID123'],
  ['Illustrative Company D', 'Bengaluru', 'L17110MH1973PLC019786'],
  ['Illustrative Company E', 'Pune', ''],
]
  .map((row) => row.map((cell) => `"${cell.replaceAll('"', '""')}"`).join(','))
  .join('\r\n')

export function CsvImport({
  onResults,
}: {
  onResults: (batch: Batch | null) => void
}) {
  const [dataset, setDataset] = useState<Dataset | null>(null)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const input = useRef<HTMLInputElement>(null)

  const headers = dataset
    ? headerNames(dataset.table, dataset.headerPresent)
    : []
  const detection = dataset ? detectionFor(dataset, headers) : null
  const dataRows = dataset
    ? dataset.headerPresent
      ? dataset.table.records.slice(1)
      : dataset.table.records
    : []
  const selected = dataset?.selected ?? []
  const selectedCount = selected.reduce(
    (total, column) =>
      total + dataRows.filter((row) => (row[column] ?? '').trim()).length,
    0,
  )

  async function load(file?: File) {
    if (!file) return
    onResults(null)
    setError('')
    setDataset(null)
    setBusy(true)
    try {
      if (!file.name.toLowerCase().endsWith('.csv'))
        throw new TypeError('Please upload a CSV file.')
      if (file.size > csvLimits.bytes)
        throw new RangeError('This file exceeds the 5 MB upload limit.')
      const bytes = await file.arrayBuffer()
      let decoded: string
      try {
        decoded = new TextDecoder('utf-8', { fatal: true }).decode(bytes)
      } catch {
        throw new TypeError(
          'This file is not valid UTF-8. Save it as UTF-8 CSV and try again.',
        )
      }
      if (decoded.includes('\0') || /^%PDF-/i.test(decoded.trimStart()))
        throw new TypeError('This file does not contain readable CSV text.')
      const table = parseCsv(decoded)
      if (!table.records.length)
        throw new TypeError('This file contains no data records.')
      const guess = detectHeaderRow(table.records)
      const headerPresent = guess.suggested
      if (table.records.length - Number(headerPresent) > 10_000)
        throw new RangeError(
          'Your file contains more than 10,000 data records.',
        )
      const names = headerNames(table, headerPresent)
      const found = detectIdentifierColumns(
        headerPresent ? table.records.slice(1) : table.records,
        names,
      )
      const initial = found.selected === null ? [] : [found.selected]
      setDataset({
        file,
        table,
        headerPresent,
        selected: initial,
        manuallySelected: false,
        headerConfirmed: guess.confident,
        uncertainHeader: !guess.confident && guess.suggested,
      })
      if (table.records.length === 1 && headerPresent)
        setError(
          'This file contains a header but no data records. Turn off the header option to review the first row.',
        )
    } catch (cause) {
      setError(
        cause instanceof RangeError ||
          cause instanceof TypeError ||
          cause instanceof SyntaxError
          ? cause.message
          : 'We could not read this file. Try saving it as UTF-8 CSV and uploading it again.',
      )
    } finally {
      setBusy(false)
      if (input.current) input.current.value = ''
    }
  }

  function removeFile() {
    setDataset(null)
    setError('')
    onResults(null)
    if (input.current) input.current.value = ''
  }

  function changeHeaders(headerPresent: boolean) {
    if (!dataset) return
    const updated = { ...dataset, headerPresent }
    const names = headerNames(updated.table, headerPresent)
    const found = detectionFor(updated, names)
    setDataset({
      ...updated,
      selected: dataset.manuallySelected
        ? dataset.selected.filter((column) => column < names.length)
        : found.selected === null
          ? []
          : [found.selected],
      headerConfirmed: headerPresent,
    })
    onResults(null)
    setError('')
  }

  function selectColumn(column: number) {
    if (!dataset) return
    setDataset({ ...dataset, selected: [column], manuallySelected: true })
    onResults(null)
    setError('')
  }

  function toggleBoth(checked: boolean) {
    if (!dataset || !detection?.complementary) return
    setDataset({
      ...dataset,
      selected: checked ? [...detection.complementary] : [],
      manuallySelected: true,
    })
    onResults(null)
  }

  function confirmHeader(checked: boolean) {
    if (!dataset) return
    setDataset({ ...dataset, headerConfirmed: checked })
    onResults(null)
    setError('')
  }

  function check() {
    if (!dataset) return
    if (
      dataset.headerPresent &&
      dataset.uncertainHeader &&
      !dataset.headerConfirmed
    ) {
      setError(
        'Confirm that the first row contains headers, or turn off the header option to keep it as data.',
      )
      return
    }
    if (!selected.length) {
      setError('Choose the column containing CINs or LLPINs before checking.')
      return
    }
    if (!dataRows.length) {
      setError('This file contains no data records.')
      return
    }
    try {
      const batch = extractCsvBatch(
        dataset.table.records,
        headers,
        selected,
        dataset.headerPresent,
        dataset.table.recordNumbers,
      )
      onResults(batch)
      const missing = batch.rows.filter((row) => !row.raw.trim()).length
      setError(
        `${batch.total.toLocaleString('en-US')} IDs ready: ${batch.valid.toLocaleString('en-US')} valid, ${batch.invalid.toLocaleString('en-US')} invalid${missing ? `, ${missing.toLocaleString('en-US')} missing` : ''}.`,
      )
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : 'Unable to check these records. Try a smaller file.',
      )
    }
  }

  function downloadSample() {
    const blob = new Blob(['\uFEFF', sample, '\r\n'], {
      type: 'text/csv;charset=utf-8',
    })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'cin-checker-sample.csv'
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <section
      aria-labelledby="csv-import-title"
      className="rounded-2xl border border-line bg-surface px-4 py-5 shadow-[0_4px_20px_#32165f08] sm:px-7"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 id="csv-import-title" className="text-base font-semibold">
            Import CSV
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            CSV only · up to 5 MB and 10,000 data records
          </p>
        </div>
        <button
          type="button"
          className="action text-primary"
          onClick={downloadSample}
        >
          <FileDown size={17} aria-hidden="true" /> Download sample CSV
        </button>
      </div>

      {!dataset ? (
        <div
          className="mt-4 rounded-xl border border-dashed border-[#a385aa] bg-tint/50 px-4 py-6 text-center"
          onDragOver={(event) => event.preventDefault()}
          onDrop={(event) => {
            event.preventDefault()
            void load(event.dataTransfer.files[0])
          }}
        >
          <FileUp
            className="mx-auto text-primary"
            size={24}
            aria-hidden="true"
          />
          <p className="mt-2 font-medium">Drop a CSV file here</p>
          <p className="mt-1 text-sm text-slate-600">
            UTF-8, comma, semicolon or tab separated
          </p>
          <Button
            type="button"
            className="mt-3"
            onClick={() => input.current?.click()}
          >
            Browse CSV
          </Button>
          <p className="mt-3 text-xs text-slate-600">
            Sample company names and IDs are illustrative examples only.
          </p>
          <input
            ref={input}
            className="sr-only"
            type="file"
            accept=".csv,text/csv"
            aria-label="Browse CSV"
            onChange={(event) => void load(event.currentTarget.files?.[0])}
          />
        </div>
      ) : (
        <div className="mt-4 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-line px-3 py-2 text-sm">
            <p className="min-w-0 truncate">
              <strong>{dataset.file.name}</strong> ·{' '}
              {sizeLabel(dataset.file.size)} ·{' '}
              {dataRows.length.toLocaleString('en-US')} data records ·{' '}
              {headers.length} columns
            </p>
            <div className="flex gap-1">
              <button
                type="button"
                className="action text-primary"
                onClick={() => input.current?.click()}
              >
                Replace file
              </button>
              <button
                type="button"
                className="action w-11 justify-center"
                aria-label="Remove file"
                onClick={removeFile}
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>
            <input
              ref={input}
              className="sr-only"
              type="file"
              accept=".csv,text/csv"
              aria-label="Replace CSV"
              onChange={(event) => void load(event.currentTarget.files?.[0])}
            />
          </div>

          <label className="flex min-h-11 items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={dataset.headerPresent}
              onChange={(event) => changeHeaders(event.currentTarget.checked)}
            />
            First row contains column headers
          </label>
          {dataset.headerPresent && dataset.uncertainHeader && (
            <label className="flex min-h-11 items-center gap-2 text-sm text-warning">
              <input
                type="checkbox"
                checked={dataset.headerConfirmed}
                onChange={(event) => confirmHeader(event.currentTarget.checked)}
              />
              Confirm the first row is headers before excluding it
            </label>
          )}

          <div className="rounded-lg bg-tint px-3 py-3 text-sm">
            <p className="font-medium">{detection?.explanation}</p>
            {selected.length > 0 && (
              <p className="mt-1 text-slate-600">
                Selected:{' '}
                {selected.map((column) => headers[column]).join(' and ')}
              </p>
            )}
          </div>

          <label className="block text-sm font-medium" htmlFor="csv-id-column">
            Identification column
          </label>
          <select
            id="csv-id-column"
            value={selected.length === 1 ? String(selected[0]) : ''}
            onChange={(event) =>
              selectColumn(Number(event.currentTarget.value))
            }
            className="min-h-11 w-full rounded-lg border border-[#a385aa] bg-white px-3 text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <option value="">Choose a column</option>
            {headers.map((name, index) => {
              const evidence = detection?.columns[index]
              return (
                <option key={`${index}:${name}`} value={index}>
                  {name} — {evidence?.strength ?? 'weak'} evidence;{' '}
                  {evidence?.cin ?? 0} CIN, {evidence?.llpin ?? 0} LLPIN
                </option>
              )
            })}
          </select>

          {detection?.complementary && (
            <label className="flex min-h-11 items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={selected.length === 2}
                onChange={(event) => toggleBoth(event.currentTarget.checked)}
              />
              Import both CIN and LLPIN columns
            </label>
          )}

          <div>
            <h3 className="text-sm font-semibold">
              Preview · first five data records
            </h3>
            {dataset.table.inconsistentRecords > 0 && (
              <p className="mt-1 text-xs text-warning">
                {dataset.table.inconsistentRecords} records have a different
                number of cells; missing cells will be treated as empty.
              </p>
            )}
            {dataset.table.blankRecords > 0 && (
              <p className="mt-1 text-xs text-slate-600">
                {dataset.table.blankRecords} completely blank records skipped.
              </p>
            )}
            <div className="mt-2 max-w-full overflow-auto rounded-lg border border-line">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-tint">
                  <tr>
                    <th scope="col" className="px-3 py-2 font-semibold">
                      Record
                    </th>
                    {headers.map((name, index) => (
                      <th
                        key={`${index}:${name}`}
                        className={`max-w-48 px-3 py-2 font-semibold ${selected.includes(index) ? 'bg-primary/10 text-primary' : ''}`}
                      >
                        {name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {(dataset.uncertainHeader && !dataset.headerConfirmed
                    ? dataset.table.records.slice(0, 5)
                    : dataset.table.records.slice(
                        dataset.headerPresent ? 1 : 0,
                        (dataset.headerPresent ? 1 : 0) + 5,
                      )
                  ).map((row, index) => (
                    <tr key={index} className="border-t border-line">
                      <td className="px-3 py-2 font-mono text-xs text-slate-600">
                        {dataset.uncertainHeader && !dataset.headerConfirmed
                          ? dataset.table.recordNumbers[index]
                          : dataset.table.recordNumbers[
                              index + Number(dataset.headerPresent)
                            ]}
                        {dataset.uncertainHeader &&
                        !dataset.headerConfirmed &&
                        index === 0
                          ? ' · possible header'
                          : ''}
                      </td>
                      {headers.map((_, column) => (
                        <td
                          key={column}
                          className={`max-w-48 truncate px-3 py-2 ${selected.includes(column) ? 'bg-primary/5 font-medium text-primary' : ''}`}
                        >
                          {row[column] ?? ''}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <p className="text-sm text-slate-600">
            {selectedCount.toLocaleString('en-US')} non-empty values selected.
            Empty ID cells in populated records are kept in results.
          </p>
          <div
            role="status"
            aria-live="polite"
            className="min-h-5 text-sm text-error"
          >
            {busy ? 'Reading CSV locally…' : error}
          </div>
          <div className="flex flex-col-reverse items-center justify-between gap-3 sm:flex-row">
            <p className="flex items-center gap-2 text-sm text-slate-600">
              <LockKeyhole
                size={16}
                className="shrink-0 text-primary"
                aria-hidden="true"
              />
              Your CSV is processed locally and never uploaded.
            </p>
            <Button
              type="button"
              className="w-full sm:w-44"
              disabled={
                busy ||
                selected.length === 0 ||
                (dataset.headerPresent &&
                  dataset.uncertainHeader &&
                  !dataset.headerConfirmed)
              }
              onClick={check}
            >
              <span>Check IDs</span>
              <ArrowRight size={19} aria-hidden="true" />
            </Button>
          </div>
        </div>
      )}

      {!dataset && (
        <>
          <p className="mt-3 flex items-center gap-2 text-sm text-slate-600">
            <LockKeyhole
              size={16}
              className="shrink-0 text-primary"
              aria-hidden="true"
            />
            Your CSV is processed locally in your browser. The file is never
            uploaded.
          </p>
          <div
            role="status"
            aria-live="polite"
            className="mt-2 min-h-5 text-sm text-error"
          >
            {busy ? 'Reading CSV locally…' : error}
          </div>
        </>
      )}
    </section>
  )
}
