# CIN Checker

**Module 11 · End-to-end journeys and regression checks** · Independent recruitment assignment for FileSure India. No affiliation or endorsement implied.

Run `node scripts/benchmark.mjs` with Playwright Chromium installed to measure validation, filtering and CSV generation. See [browser timings](docs/security-performance.md#module-10) and [keyboard verification](TESTING.md#module-10).

A finance professional with a mixed list of Indian company and LLP identifiers should be able to find errors, see the original line and understand what each number encodes. [Open CIN Checker on Netlify](https://cincheck.netlify.app/) without signing in.

## What a check should show

|Example input|Expected local result|
|---|---|
|L17110MH1973PLC019786|Valid CIN · company · listed · Maharashtra · 1973 · public limited · registration 019786|
|AAA-1234|Valid LLPIN · LLP · listing, state, year and company type unavailable|
|AAA1234|Invalid · insert a hyphen after the third letter|

## Format validation and registry checks

1. **Check IDs** validates the format of each CIN or LLPIN in your browser. **Valid format** means the ID follows the expected structure. It does not confirm registration.
2. **Check Registry** sends one selected ID through our server to the FileSure sandbox API. If the sandbox has a matching record, the app displays its name and available status.

**This registry check uses test data only.** To verify whether a company or LLP is registered in the real world, check its master data on the [Ministry of Corporate Affairs (MCA) website](https://www.mca.gov.in/). A sandbox match or a missing record cannot establish live registration.

### Try a registry check

1. [Download the FileSure sandbox CSV](https://github.com/Amanraj-S/CIN-CHECKER/raw/refs/heads/main/filesure-sandbox-ids.csv) with 52 sample IDs.
2. In CIN Checker, choose **Import CSV** and select `filesure-sandbox-ids.csv`. The first row is the `CIN/LLPIN` column header.
3. Click **Check IDs** to validate all 52 formats locally.
4. Open **Details** for a valid row and click **Check Registry** to look up that ID in the FileSure sandbox. Repeat for any other row you want to check.

## Find and export results

After **Check IDs**, search by partial ID, state, listing or company type. Combine the search with format, entity and duplicate filters. Review shows valid rows with warnings.

Choose **Invalid format** and **All entities** to see every invalid row. The **CIN** and **LLPIN** filters include invalid IDs when the checker can infer their type. For example, `AAA1234` appears under **LLPIN** as **Likely LLP** because the hyphen is missing. Select **Valid format** as well to exclude these rows.

**Duplicate groups** shows the first occurrence and all repeats. **Repeats only** excludes the first occurrence. **First only** keeps one row per normalized ID, including IDs seen once. Line numbers always refer to the original input.

**Export CSV** downloads all matching rows across pages in input order. **Reset filters** restores the full batch for export. The file includes local format checks and decoded fields. Import number codes and serials as text to keep leading zeros. Formula-like cells receive a protective apostrophe.

## Import a CSV

Choose **Import CSV** to drop or browse for a `.csv` file. The file is read locally in your browser and is never uploaded. UTF-8 comma, semicolon and tab-separated files are supported, including quoted commas, escaped quotes, BOMs and line breaks inside quoted cells. Download the sample file to see the expected shape.

Files are limited to 5 MB, 10,000 data records, 100 columns and 20,000 characters per cell. Blank records are skipped and counted. Missing IDs in otherwise populated rows stay in the results as invalid entries. Headered and headerless files are supported; check **First row contains column headers** if the suggestion is wrong. The preview uses CSV record numbers, so a quoted cell with embedded line breaks does not change the displayed record number.

The detector scores normalized header hints together with CIN/LLPIN structural matches across the column. A single weak coincidence cannot select a column. Close matches and separate CIN/LLPIN columns require an explicit choice. If uncertain, choose the identification column yourself. Existing format rules, filters, duplicate handling and safe result export apply to imported IDs too. CSV import does not start a FileSure lookup.

Detection ranks are deterministic hints, not probabilities: recognized CIN/LLPIN headers add 35 points, generic ID headers add 12, exact values add up to 10 each (three counted), the exact-value share adds up to 60, and near-shaped malformed values add up to 8. A column is strong only with at least two exact IDs, at least 60% exact among non-empty cells and a score of 60 or more. One matching value alone cannot make a strong column. The best strong column is selected only when there is no close tie; candidates within 12 points, and Previous/Current CIN pairs, require a manual choice. Unknown text headers suggested by the following rows require confirmation before the first record is excluded.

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
3. Choose **Try sample data → Check IDs → Details → Check Registry** on the first or second sample. The local Vite middleware sends only the selected ID to FileSure’s free sandbox. Line 4 is invalid.
4. If configuration is unavailable, check the filename, restart the server and verify the sandbox credentials and access. No retries run automatically. Local validation still works.

The sandbox cannot establish live registration. Use [MCA](https://www.mca.gov.in/) for company or LLP master data. Confirm FileSure permits public display before enabling lookups on your own deployment. See [security controls](docs/security-performance.md).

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

## Netlify hosting

[netlify.toml](netlify.toml) builds the static site into `dist` and serves `POST /api/registry` through [registry.mts](netlify/functions/registry.mts). Set `FILESURE_API_KEY` (sandbox `fsk_test_` key) and `FILESURE_PUBLIC_SANDBOX_ENABLED=true` in Netlify environment variables scoped to **Functions** / **Runtime**. When you click **Check Registry**, the function checks the selected ID’s format and sends it to FileSure’s sandbox. FileSure determines coverage. Public lookup requires the exact flag value `true`. After updating these settings, redeploy and try the first two sample records.

## Reading guide

- [Primary sources and sandbox contract](docs/research.md) · [Validation rules and examples](docs/validation-rules.md)
- [Design system](docs/design-system.md) · [Security and performance](docs/security-performance.md)
- [Delivery plan](docs/development-plan.md) · [Requirement coverage](docs/requirements-traceability.md)
- [Decisions](DECISIONS.md) · [Testing](TESTING.md) · [Bugs](BUGS.md) · [Changes](CHANGELOG.md) · [Contributor instructions](AGENTS.md)

## AI conversation history

- [Antigravity chat history](ai-chats/Antigravity_CHAT_HISTORY.md)
- [ChatGPT project conversation](ai-chats/chatgpt-export-cin-checker-project-2026-12-30.md)
- [Codex conversation (privacy-filtered public copy)](ai-chats/codex-cin-checker-full-chat-public.md)
- [Gemini project conversation](ai-chats/gemini-export-cin-checker-2026-12-30.md)
