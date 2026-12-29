# CIN Checker

**Module 10 · Performance, responsive layout and accessibility** · Independent recruitment assignment for FileSure India. No affiliation or endorsement implied.

Run `node scripts/benchmark.mjs` with Playwright Chromium installed to measure validation, filtering and CSV generation. See [browser timings](docs/security-performance.md#module-10) and [keyboard verification](TESTING.md#module-10).

A finance professional with a mixed list of Indian company and LLP identifiers should be able to find errors, see the original line and understand what each number encodes. The planned public page requires no login.

## What a check should show

|Example input|Expected local result|
|---|---|
|L17110MH1973PLC019786|Valid CIN · company · listed · Maharashtra · 1973 · public limited · registration 019786|
|AAA-1234|Valid LLPIN · LLP · listing, state, year and company type unavailable|
|AAA1234|Invalid · insert a hyphen after the third letter|

These are format examples. They make no claim about registration. **Check IDs** stays in the browser. **Check Registry** sends one selected, format-valid CIN or LLPIN through a server to FileSure's free sandbox. FileSure reports whether it has that record in its sandbox. A missing record is no evidence of fraud.

## Find and export results

After **Check IDs**, search by partial ID, state, listing or company type. Combine the search with format, entity and duplicate filters. Review shows valid rows with warnings. Invalid rows have no decoded entity, so choose All entities to see them.

**Duplicate groups** shows the first occurrence and all repeats. **Repeats only** excludes the first occurrence. **First only** keeps one row per normalized ID, including IDs seen once. Line numbers always refer to the original input.

**Export CSV** downloads all matching rows across pages in input order. **Reset filters** restores the full batch for export. The file includes local format checks and decoded fields. Import number codes and serials as text to keep leading zeros. Formula-like cells receive a protective apostrophe.

## Review locally

Use Node.js 24 LTS with npm. From the repository root run these commands in order.

```sh
npm ci --ignore-scripts
npm run dev
```

Open the local link Vite prints. Choose **Try sample data**, then **Check IDs**. Expect three valid entries and one invalid entry on line 4. Edit the last line to AAA-1234 and check again. Clear resets the form. Open **Format guide** for field meanings and batch limits.

Check up to **10,000 nonblank IDs** per batch. Results show 25 rows at a time. Expand Details to see the original input, CIN fields or LLPIN limitations. Copy uses the normalized ID. Blank lines count toward line numbers. Repeats count toward totals and reference their first line. Editing clears results. Checks run in memory without credentials.

[Desktop results](docs/results.png) · [Mobile results](docs/results-mobile.png)

[Desktop screenshot](docs/homepage.png) · [Phone screenshot](docs/homepage-mobile.png)

### Test FileSure locally

1. In the project root, open `.env.local`. On a fresh checkout copy `.env.example` to `.env.local` first. Paste your **free sandbox** key after `FILESURE_API_KEY=`. Keep public access disabled. Never put the key in source code, a browser field, Git or chat.
2. Restart `npm run dev` and open the localhost URL. The static preview has no registry server.
3. Choose **Try sample data → Check IDs → Details → Check Registry** on any valid CIN or LLPIN. Each lookup sends only the selected ID. FileSure returns details for sandbox records and reports IDs outside its sandbox list. Line 4 of sample data is invalid.
4. If configuration is unavailable, check the filename, restart the server and verify the sandbox credentials and access. No retries run automatically. Local validation still works.

The sandbox cannot establish live registration. Use [MCA](https://www.mca.gov.in/) for company or LLP master data. The public function stays off pending provider permission and platform checks. See [security controls](docs/security-performance.md).

### Review the validation engine

Run `npm run test:coverage` for the full Vitest suite. The [Module 04 report](TESTING.md#module-04) covers field mutations, historical labels, Indian year rollover, LLPIN edge cases and batch limits. The [defect register](BUGS.md) explains how a damaged CIN could receive LLPIN guidance.

Run `npm test -- tests/domain.test.ts` to check the [focused examples](tests/domain.test.ts). The [entry points](src/domain/batch.ts) run in memory with no network or storage.

```ts
import { validateBatch } from './src/domain/batch'

const batch = validateBatch(' aaa-1234 \n\nAAA-1234\nAAA1234')
console.log(batch.total, batch.valid, batch.invalid, batch.duplicates) // 3 2 1 1
```

The second result points to line 1. The last explains the missing separator. A valid shape may carry warnings for unfamiliar codes. Registration requires separate evidence. Split pastes exceeding 10,000 nonblank rows or 2,000,000 UTF-16 code units before calling the batch parser. See [limits and field meanings](docs/validation-rules.md).

React and strict TypeScript power the homepage. Vite builds the page, Tailwind supplies styles and Lucide provides icons. See the [architecture](docs/architecture.md) for future modules.

## Quality checks

Run `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm test`, `npm run test:coverage` and `npm audit`. Use `npm run format` to apply Prettier. Build before browser tests so Playwright exercises the current production assets.

```sh
npm run build
npx playwright install --only-shell chromium
npm run test:e2e
```

Use `npm run preview` to inspect dist locally. GitHub Actions runs the checks on pushes and pull requests. See [test evidence](TESTING.md) for local versions and browser options.

## Reading guide

- [Primary sources and sandbox contract](docs/research.md) · [Validation rules and examples](docs/validation-rules.md)
- [Design system](docs/design-system.md) · [Security and performance](docs/security-performance.md)
- [Delivery plan](docs/development-plan.md) · [Requirement coverage](docs/requirements-traceability.md)
- [Decisions](DECISIONS.md) · [Testing](TESTING.md) · [Bugs](BUGS.md) · [Changes](CHANGELOG.md) · [Contributor instructions](AGENTS.md)

The owner will provide original Markdown exports in ai-chats/. Review for sensitive disclosures before staging. No transcript has been generated.
