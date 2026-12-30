# CIN Checker project testing summary

The [Netlify demo](https://cincheck.netlify.app/) displayed both FileSure sandbox records in signed-out Chrome. The main validation, navigation, CSV and registry journeys passed. Large automated text entry and keyboard navigation have limitations described below.

This report combines recorded runs. The module suites overlap, so adding their counts would count the same tests more than once. See the [live review](#live-netlify-review), [module overview](#project-verification-by-module), [11 browser cases](#module-11) and [original test plan](#implementation-backlog).

## Live Netlify review

The version reviewed was [commit 91562c7](https://github.com/Amanraj-S/CIN-CHECKER/commit/91562c7012ffb92371208b8f07f17c9e03fb4c38). GitHub Actions reported a successful Quality run for that revision. The checks below used Chrome with synthetic input and the two built-in sandbox examples.

| Check | Observed result | Outcome |
|---|---|---|
| Public access | The HTTPS page opened without a login and returned HTTP 200. | Pass |
| Sample input | Four rows produced three valid formats and one invalid format. Line 4 identified the missing hyphen and suggested a correction. | Pass |
| Format and entity filters | Valid format returned three rows and Invalid format returned one. LLPIN included the valid LLP and the malformed ID classified as Likely LLP. CIN returned two rows. | Pass |
| Search and export | Searching for the sample LLPIN and exporting CSV included the matching ID and excluded the unrelated company ID. Reset restored the batch. | Pass |
| Duplicates and copy | The **Repeats only** filter showed the normalized duplicate and referenced line 1. The copy action showed confirmation. | Pass |
| Editing and recovery | Edit IDs returned to the input. Clear emptied the field and removed results. | Pass |
| CSV import | The sample downloaded. A mixed CSV produced invalid and duplicate feedback. An empty file produced a clear error. | Pass |
| Responsive layout | At 320, 768 and 1366 CSS pixels, the guide, results, filters and CSV workflow fit without horizontal page overflow. | Pass |
| Keyboard navigation | Escape closed the guide and restored focus. Tab reached both input tabs. Right Arrow stayed on Paste IDs. | Partial |
| Large batch | A simulated paste of 10,000 valid IDs produced 10,000 valid and zero invalid rows. Page 400 showed the last row. Previous and Next worked. | Pass |
| Over the limit | Submitting 10,001 nonblank rows displayed a message to split the batch and returned no results. | Pass |
| Direct automated entry | Automated fill and direct keyboard insertion stalled before validation with 10,000 IDs. See B03 in the [bug record](BUGS.md). | Timed out |

### FileSure sandbox

Each lookup followed a separate **Check Registry** click. Both responses had state `found` and the browser displayed the returned name. These checks establish sandbox connectivity only. They cannot confirm current registration.

| Sample | HTTP status | Click to response | Outcome |
|---|---:|---:|---|
| Company · `U74999HR2015FTC056386` | 200 | 2.26 s | Pass |
| LLP · `AAB-8737` | 200 | 1.24 s | Pass |

### Response times

| Live Chrome measurement | Observed time |
|---|---:|
| First page load | 1.04 s |
| Two warm page loads | 0.19 s and 0.18 s |
| Simulated paste of 10,000 IDs until the line count appeared | 1.36 s |
| Check IDs until the results table appeared for that batch | 1.53 s |

These are individual observations. The large-batch timings include browser work. The [local benchmarks](docs/security-performance.md) measure processing separately across repeated runs.

## Project verification by module

| Module | Scope | Recorded result |
|---|---|---|
| 01 | Repository, reference sources, documentation links and ignored files | Five checks passed. The reference homepage blocked inspection of its styles. |
| 02 | Installation, code quality, components and responsive browser checks | Three component tests passed. Three layout cases passed in each of Edge and Chromium. |
| 03 | CIN and LLPIN decoding, historical codes, leading zeros, errors and duplicate references | 21 Vitest and 3 Chromium checks passed. |
| 04 | Malformed IDs, year boundary, classification and batch limits | After the recorded correction, 100 Vitest and 3 Chromium checks passed. |
| 05 | Input, sample replacement, keyboard focus, error recovery and paste | 103 Vitest and 4 Playwright checks passed. The separate automated fill timeout is recorded above. |
| 06 | Decoded details, copy fallback, safe text, pagination and overflow | 108 Vitest and 4 browser checks passed. |
| 07 | Registry validation, quotas, timeouts, duplicate lookups and stale responses | 131 Vitest and 6 Chromium checks passed with fixtures. Live results are listed separately above. |
| 08 | Search, duplicates, filters and CSV export | 146 Vitest and 8 Chromium checks passed. Coverage was 85.71% of lines and 91.16% of branches. |
| 09 | Security and release checks | The [security review](docs/security-performance.md) documents controls. Module 10 recorded a passing asset scan and zero known vulnerabilities in cached audit data. |
| 10 | Performance, responsive layout and accessibility | 146 Vitest and 9 Chromium checks passed. Local Lighthouse median performance scores were 95 mobile and 100 desktop. Both accessibility medians were 100. |
| 11 | End-to-end regression | All 11 Chromium cases passed. See [Module 11](#module-11) for each case. |

### CSV import performance

For 10,000 rows in local Chrome, the 95th percentile for parsing, column detection and validation was **111.30 ms** for distinct IDs and **107.80 ms** for repeated IDs. These measurements used synthetic files and excluded disk access. See the [CSV benchmark](docs/security-performance.md#intelligent-csv-import).

### Remaining verification

The live review used Chrome at simulated widths. Physical phones, real clipboard paste and undo at the batch limit, full screen-reader navigation, and signed-out Firefox and WebKit journeys remain unverified. FileSure permission for public display is a separate review item.

## Module 11

The full Playwright run passed all 11 Chromium tests on 2026-12-29. It includes 320, 768 and 1440 pixel layouts, keyboard guide and result navigation, a 10,000-row batch, local-only validation, cross-page filtered CSV download, security headers, input recovery, clipboard copy and isolated registry failures.

- Browser: Chromium 161.0.8219.4
- Command: `npm run test:e2e -- --workers=1 --reporter=line`
- Result: **11 passed, 0 failed**

| # | Test case | Checks performed | Result |
|---:|---|---|---|
| 1 | Keyboard and layout at 320 px | Primary action visibility, keyboard guide operation, input submission, results focus, detail access and no horizontal overflow | PASS |
| 2 | Keyboard and layout at 768 px | Same guided flow and responsive layout checks | PASS |
| 3 | Keyboard and layout at 1440 px | Same guided flow and responsive layout checks | PASS |
| 4 | 10,000 mixed identifiers | Local-only paste, counts, 25-row pagination, page 400 navigation and clear recovery | PASS |
| 5 | Search, duplicate filter and CSV | Page reset, all filtered rows in export, empty results and reset | PASS |
| 6 | Production preview security headers | CSP, nosniff, referrer policy, permissions policy and frame denial | PASS |
| 7 | Empty and invalid input recovery | Empty submission focus, blank lines, preserved source lines, edit and clear | PASS |
| 8 | Clipboard copy | Copies normalized LLPIN and announces success | PASS |
| 9 | Sandbox lookup and stale responses | Unsupported record feedback, explicit requests only, pending state and stale result rejection | PASS |
| 10 | Local server configuration failure | Invalid server key reports configuration issue without provider traffic | PASS |
| 11 | User supplied sandbox CIN | Explicitly selected valid CIN returns the isolated fixture result | PASS |

Tests used isolated FileSure fixtures. The last case did not call FileSure.

## Module 10

2026-12-29 · Windows · 146 Vitest checks and nine Chromium checks passed, zero failed or blocked on the final runs. TypeScript, production build, lint, formatting and asset scan passed. Offline npm audit reported zero known vulnerabilities in cached data.

|Case|Action|Observation|
|---|---|---|
|P10|Run node scripts/benchmark.mjs in Chromium|All six mixed batch cases passed their validation targets. See [measurements](docs/security-performance.md#module-10).|
|R10|Run npm run test:e2e with one worker on a production build|320×568, 768×800 and 1440×800 fit the viewport with details expanded. Keyboard navigation opened and dismissed the guide, returned to its trigger, submitted samples, focused Results with a 2px outline and reached Edit IDs and search. Details controls measured at least 44px high.|
|A10|Scan expanded results at 320px using axe-core WCAG 2.0 and 2.1 A and AA tags|The previous-page control triggered label-content-name-mismatch. After the B06 fix the same scan returned zero violations. Lighthouse scored the initial page separately.|
|P11|Check the production preview at 320px using alternating AAA-0001 and U17110MH1973PTC000001 with a fresh document per size|From submit click through two animation frames, 100, 1,000 and 10,000 inputs took 93.7, 49.5 and 133.2 ms. Each rendered 25 rows at 320px document width. Single observations include rendering and scheduling. The first exceeded 50 ms including rendering.|

P11 injected a native textarea input event before timing. A previous synthetic paste skipped smaller lists because the browser handles short pastes natively. Discarded those samples and required 25 rendered rows. Lighthouse scores preceded the pagination label fix. Physical devices and assistive technology sessions remain unverified.

## Module 09

See the [security controls](docs/security-performance.md#module-09-controls) and the [Module 10 checks](#module-10) for asset scan and dependency audit results.

## Module 08

All eight Playwright checks passed in Chromium on the configured ports. The initial export test timed out matching a label containing select options. It now targets the accessible combobox name. An isolated rerun used a different port from the registry test's fixed URL. The final run used the standard configuration.

2026-12-29 · Windows · npm run test:coverage passed 146 tests. Vitest measured 85.71% lines and 91.16% branches. Production build, typecheck, lint and npm audit passed with zero reported vulnerabilities.

|ID|Case|Expected and observed|Result|
|---|---|---|---|
|F08|[Combined filters](tests/tools.test.ts), mixed case, blank lines, invalid repeats and unknown codes|First lines stay attached to repeats. Review includes valid rows with warnings. Filtering 10,000 alternating IDs for one repeated ID returns 4,999 repeats ending on line 10,000.|PASS|
|C08|CSV quotes, leading zeros, tabs, formula characters, Unicode prefixes and filtered export|Escaped fields retain embedded quotes and digits. Risky cells start with an apostrophe. The 4,999 matches produce 4,999 data records.|PASS|
|W08|[Chromium download](tests/e2e/export.spec.ts) starting on page three|Search retains focus and resets pagination. CSV contains 29 matching repeats across two pages. Empty results disable export. Reset restores 61 rows. No requests during filtering or download.|PASS|

Spreadsheet checks cover generated file contents. Manual Excel and LibreOffice imports remain open.

## Module 07

2026-12-29 · Windows · 131 Vitest and 6 Chromium checks passed, zero failed or blocked on final runs. One separate authenticated smoke test deferred to the owner. No genuine key or provider traffic. Public deployment excluded.

|ID|Input or action|Expected|Observed|
|---|---|---|---|
|S01|[Server fixtures](tests/registry.test.ts) for both IDs and error codes|Only matched records and explicit absence displayed|PASS, unrelated fields and provider messages discarded|
|S02|Invalid keys, extra fields, oversized streams, quota faults, timeout, throttling|Fail safely with no live usage|PASS, third simultaneous call and eleventh within one minute rejected|
|S03|[Component fixtures](tests/registry-ui.test.tsx) including duplicate clicks|One request and consistent messages|PASS|
|S04|[Chromium](tests/e2e/registry.spec.ts) with delayed synthetic response, clear, new batch, invalid local configuration|No automatic lookup or stale display, safe fallback|PASS after B05 fix|
|S05|Local 10,000-row regression and widths 320, 768 and 1440|No batch transmission or page overflow|PASS|
|S06|Owner follows [sandbox steps](README.md#test-filesure-locally) for both IDs|Compare names and available status with FileSure|NOT RUN by request|

Coverage across the configured Vitest files was 87.64% statements, 90.30% branches, 80.59% functions and 88.57% lines. The Vite adapter ran separately in Chromium. Format, lint, strict type check and build passed. npm audit reported zero vulnerabilities. Built JS was 78.96 kB gzip. No server key variable, test prefix, upstream host or API key header found in dist.

## Module 06

Executed 2026-12-29 on Windows with Vitest and Playwright Chromium. Run npm run test:coverage, npm run build and npm run test:e2e. Earlier 20,000-row evidence refers to the old limit.

|ID and module|Input and preconditions|Steps and expectation|Actual evidence|Status|
|---|---|---|---|---|
|R01 CIN|Padded lowercase and repeat separated by a blank line|Submit, expand, collapse and edit. Check all six fields, original, repeat and reset|[Component test](tests/results.test.tsx) matched 019786 and line 1, then removed stale table|PASS|
|R02 explanations|LLPIN, unfamiliar codes, six malformed fields and markup|Expand rows. Check serial, unavailable fields, preserved codes, issue list and safe text|Both cases passed. Six errors displayed and zero injected images|PASS|
|R03 copy|Stubbed clipboard accepts or rejects|Copy lowercase ID. Expect normalized text and manual fallback on denial|Both cases passed, including feedback and expanded original|PASS|
|R04 layout and guide|320×568, 768×800 and 1440×800|Use keyboard, inspect guide, submit and expand both families. Check overflow|Three [browser cases](tests/e2e/design.spec.ts) passed with 10,000 in the guide. Reviewed [desktop](docs/results.png) and [mobile](docs/results-mobile.png)|PASS|
|R05 limits|10,000 mixed rows and 10,001 nonblank rows|Simulate paste, jump to page 400, move back and forward, clear. Reject excess without truncation|25 rows mounted, line 10,000 reachable, no requests observed after load. [Overflow test](tests/input.test.tsx) retained full input|PASS|

108 Vitest and four browser cases passed. V8 reported 89.44% lines and 96.47% branches overall. Formatting, lint and TypeScript build passed. Clipboard permission tests used mocks. Physical devices and assistive technologies remain scheduled for later review.

## Module 05

Executed 2026-12-29 on Windows with Node 25.2.0. Run npm run test:coverage, npm run build and npm run test:e2e. [Component tests](tests/input.test.tsx) and [Chromium tests](tests/e2e/design.spec.ts) replace the retired palette interactions. Shared button checks remain.

|ID and area|Preconditions and input|Steps and expectation|Actual|Status|
|---|---|---|---|---|
|H1 input|Empty, spaces, lowercase LLPIN|Submit, edit, check and clear. Expect focus, error recovery and reset|Feedback and value reset correctly|PASS|
|H2 sample|Existing text and mixed sample|Cancel and accept replacement. Check totals and first failing line|Original retained on cancel. Three valid, one invalid on line 4|PASS|
|H3 safety|20,001 nonblank lines, unknown state and markup|Submit and correct overflow. Verify warning, line count and inert text|Kept full value, recovered and reported physical line 3 for markup|PASS|
|H4 responsive|Chromium at 320×568, 768×800, 1440×800|Tab to guide, open and dismiss, load sample, submit and clear. Check focus, button visibility and page width|3/3 passed. Reviewed rendered pages at 320, 768 and 1200px|PASS|
|H5 bulk paste|Two surrounding IDs and selected text|Dispatch a plain-text ClipboardEvent with 9,998 CRLF-separated IDs. Check count, submit, clear and observe network after load|10,000 valid, zero invalid, no requests. Simulated clipboard event|PASS|
|H6 browser insertion|Initial 10,000-row automated fill|Use locator.fill to populate the textarea within the test timeout|30-second timeout before validation. See B03 for the paste mitigation|FAIL|

Final suite passed 103 Vitest cases and four Playwright cases. H6 documents the separate initial fill experiment. TypeScript, ESLint, production build and Prettier passed. V8 measured 89.51% lines and 96% branches overall. The browser suite exercises dialog and paste behavior outside V8 unit coverage. Real phone keyboards, clipboard undo, full screen-reader review and the integrated results dashboard remain untested.

## Module 04

Executed on 2026-12-29, Windows, Node 25.2.0 and Vitest 4.1.12. Run `npm test -- tests/cin.test.ts tests/llpin.test.ts tests/batch.test.ts` for the 79 new cases. Each parameterized input counts once. Code combinations are synthetic format fixtures. Actual identifiers in the original engine suite are documented in [research](docs/research.md).

|ID and module|Preconditions and input|Procedure and expected result|Actual and evidence|Status|
|---|---|---|---|---|
|Q1 CIN errors|Assignment CIN with one change per position, damaged prefix and three lengths|Compare the failing field and position at each of 21 offsets. For shifted input expect a length issue. For ABC- followed by the original tail expect listing and industry errors|25/25 after B02. First run misclassified the damaged prefix. [Cases](tests/cin.test.ts)|PASS|
|Q2 CIN reference|Two listing flags, twelve types, seven regional codes and two unknowns with a future year|Compare labels, padded numbers and mixed warning/error order|22/22 matched. Unknown codes kept both warnings. [Cases](tests/cin.test.ts)|PASS|
|Q3 CIN clock|Fake UTC clock on 31 December 2026 and CIN year 2027|Advance from 18:29:59 to 18:30:00 UTC and check the Indian year|1/1 rejected the future year then accepted it at midnight. Clock restored after test|PASS|
|Q4 LLPIN|Four normalized examples and thirteen malformed strings|Verify LLP-only fields and padded serials. Mutate count, hyphen, spaces, Unicode and digits|17/17 matched including the missing hyphen with five digits. [Cases](tests/llpin.test.ts)|PASS|
|Q5 classification|Blank, foreign and ambiguous single values|Check diagnostic code and null details|6/6 matched. [Cases](tests/llpin.test.ts)|PASS|
|Q6 bulk|Whitespace, mixed newlines, invalid repeats, lookalikes, 10k unique rows and both budgets|Compare original text, line references, totals, equality at the limit and RangeError one unit over|8/8 passed. The last of 20,000 identical rows referenced physical line 2. [Cases](tests/batch.test.ts)|PASS|

The first focused run passed 78/79. After [B02](BUGS.md), `npm run test:coverage` passed 100/100 across five files including the 18 prior domain and three component tests. Chromium passed all three existing production preview tests at 320, 768 and 1440 px. Build, type checking, lint and formatting passed. The remaining integration and release checks keep their scheduled gates.

### V8 coverage

|Scope|Statements|Branches|Functions|Lines|
|---|---|---|---|---|
|src/domain|88/88|78/78|100%|100%|
|All included source|94.94%|97.75%|100%|95.55%|

Read coverage/coverage-final.json after the coverage command for per-file counters. The browser smoke tests exercise the preview outside Vitest. The Vitest report leaves main.tsx startup and a preview branch uncovered. Complete domain execution still leaves uncertainty about code meanings and real-world registration.

## Module 03

Executed 2026-12-29 on Windows 10.0.26300, Node 25.2.0. Reproduce V1–V5 with `npm test -- tests/domain.test.ts`. [Test cases](tests/domain.test.ts) include reference examples and synthetic mutations. Each parameterized input counts once.

|ID and area|Input and precondition|Steps and expectation|Actual evidence|Status|
|---|---|---|---|---|
|V1 CIN decoding|Assignment example and five government records|Decode listed, unlisted, Pune, Coimbatore, Odisha, government and historical non-profit fields. Preserve 019786|6/6 matched expected fields and labels|PASS|
|V2 CIN errors|Six corrupted fields, then unknown state and type|Inspect fields, positions, warning severities and labels|2/2 passed. Six errors on one row and two warnings on another|PASS|
|V3 year and alignment|1862 fixture with reference years 1862 and 1861, zero and shortened variants|Accept boundary, reject later and zero, isolate length failure|1/1 passed|PASS|
|V4 LLPIN|Padded lowercase, missing, extra or Unicode separator, invalid letters and digits|Check only LLP fields on success and exact issue list on failure|7/7 passed|PASS|
|V5 batch|Mixed CRLF, LF and CR, blanks, repeats, long text and over-budget submissions|Check physical lines, duplicate pointers, counts, full raw line and explicit RangeError|2/2 passed|PASS|

The full Vitest run passed 21/21 including three existing component cases. The coverage rerun passed with 98.73% domain lines and 97.36% domain branches. Formatting also passed. Production preview regression passed 3/3 in Chromium at 320, 768 and 1440px. Type checking, lint and build passed. The [timing record](docs/security-performance.md) covers the domain in isolation. Broader suites T01–T08 retain their planned scope.

## Module 02

2026-12-29 on Windows, Node 25.2.0, npm 11.6.2. See [setup commands](README.md). GitHub Actions targets Node 24 on Linux. These tests exercise the preview only.

|ID and area|Preconditions and input|Steps and expected outcome|Actual evidence|Status|
|---|---|---|---|---|
|P1 installation|Locked packages and registry access|Run npm ci --ignore-scripts, npm ls --depth=0 and npm audit. Expect resolved packages and zero findings|Clean install, dependency list succeeded and audit reported zero vulnerabilities|PASS|
|P2 code quality|Project source and configs|Run lint, typecheck and production build. Expect clean exit and generated assets|All succeeded. Vite reported 70.79 kB JS and 2.58 kB CSS gzipped|PASS|
|P3 components|jsdom, tests/preview.test.tsx|Toggle twice and try busy and disabled buttons. Expect correct state and blocked clicks|3/3 passed in Vitest and coverage rerun. 60% lines, 81.81% branches including main.tsx in scope|PASS|
|P4 browser|Built assets, tests/e2e/design.spec.ts at 320, 768 and 1440px|Check purple background, Tab focus outline, Enter and Space disclosure and document width|3/3 Edge and 3/3 Chromium passed after browser installation and B01 fix|PASS|

Initial Chromium launch failed before any page assertions because the browser executable was missing. Install the headless shell as documented. For Edge on Windows PowerShell set `$env:PW_CHANNEL='msedge'` in a fresh terminal before running the browser command. Run regressions for each fix. Keep genuine sandbox tests separate from GitHub Actions.

## Module 01

Windows PowerShell, Git 2.50.0.windows.2, 2026-12-29. Documentation review only.

|ID / module|Precondition and input|Steps and expected result|Actual and evidence|Status|
|---|---|---|---|---|
|D1 repository|Empty local folder, specified URL|Clone and compare origin and branch|Empty remote, main, matching fetch and push URLs|PASS|
|D2 rules|Public R1–R7|Compare field positions and historical examples with proposed rules|Six fields, PN and AAA-0565 documented in validation rules|PASS|
|D3 sandbox|Public portal|Compare proposed route and samples with YAML|F1 records both families, test prefix and errors|PASS|
|D4 design|Homepage|Inspect exact font and colors|Challenge page instead of CSS, tokens provisional|BLOCKED|
|D5 navigation|13 Markdown files|Resolve each relative link from its containing folder|PowerShell found no missing destinations|PASS|
|D6 hygiene|Repository ignore rules|Run git check-ignore on .env, .env.local, .env.production, node_modules/a, dist/a and private.key|All six matched|PASS|

## Implementation backlog

This original plan marked T01–T08 **NOT RUN** at planning time. The module records above document later executions. See [remaining verification](#remaining-verification) for outstanding device and browser checks.

|ID / module|Precondition and input|Steps and expected behavior|
|---|---|---|
|T01 CIN|Vitest, fixed India clock, R1–R4|Decode listed/unlisted, PLC/PTC/OPC/GOI/SGC/NPL and legacy codes. Mutate each segment, lengths and several fields together. Check zeros, future, malformed years, historical states and unknown warnings.|
|T02 LLP|Vitest, R6 samples|Vary case, letter and digit counts, hyphens and special characters. Check precise errors and absent CIN fields.|
|T03 batch|Pure parser, mixed text|Compare empty, whitespace, blank, trimmed, repeated, CRLF/LF, Unicode, very long and large inputs. Preserve original lines and counts. Reject overflow visibly.|
|T04 registry|Stub transport, synthetic fixtures only|Check supported and unsupported, missing/live keys, invalid payloads, auth, 404, quota, offline and timeout. Assert no forbidden calls, sanitized errors, busy state, deduplication and stale response suppression.|
|T05 UI|Testing Library and Playwright|Exercise first visit, sample, empty, clear, validation, details, search, filters, totals, copy, CSV and error recovery. Compare 360/768/1440px, keyboard, zoom, screen reader and contrast manually.|
|T06 security|Production build, hostile strings and oversized requests|Check output escaping, CSV formulas, request schema, concurrency, throttling, headers, logs, secrets and audit. Verify local-only network behavior.|
|T07 performance|Reference laptop and production preview|Follow security-performance protocol at 100/1k/10k. Include duplicate-heavy filtering, CSV, slow and failed network. Compare Lighthouse and timing goals.|
|T08 release|Approved deployment only|Signed-out Chromium, Firefox and WebKit plus physical phone. Check HTTPS, assets, console, local validation and configured sandbox fallback.|
