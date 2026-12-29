# Verification record

## Module 01

Windows PowerShell, Git 2.50.0.windows.2, 2026-12-29. Documentation review only.

|ID / module|Precondition and input|Steps and expected result|Actual and evidence|Status|
|---|---|---|---|---|
|D1 repository|Empty local folder, specified URL|Clone and compare origin and branch|Empty remote, main, matching fetch and push URLs|PASS|
|D2 rules|Public R1–R7|Compare field positions and historical examples with proposed rules|Six fields, PN and AAA-0565 documented in validation rules|PASS|
|D3 sandbox|Public portal|Compare proposed route and samples with YAML|F1 records both families, test prefix and errors|PASS|
|D4 design|Homepage|Inspect exact font and colors|Challenge page instead of CSS, tokens provisional|BLOCKED|
|D5 navigation|13 Markdown files|Resolve each relative link from its containing folder|PowerShell found no missing destinations|PASS|
|D6 hygiene|Repository ignore rules|Run git check-ignore on .env, .env.local, .vercel/config.json, node_modules/a, dist/a and private.key|All six matched|PASS|

## Implementation backlog

Each row is a suite to expand into dated individual cases. Actual result, execution date and artifacts are absent for all eight. Status **NOT RUN** for each. Record PASS, FAIL, BLOCKED or NOT RUN with evidence per case.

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

## Module 02

2026-12-29 on Windows, Node 25.2.0, npm 11.6.2. See [setup commands](README.md). GitHub Actions targets Node 24 on Linux. These tests exercise the preview only.

|ID and area|Preconditions and input|Steps and expected outcome|Actual evidence|Status|
|---|---|---|---|---|
|P1 installation|Locked packages and registry access|Run npm ci --ignore-scripts, npm ls --depth=0 and npm audit. Expect resolved packages and zero findings|Clean install, dependency list succeeded and audit reported zero vulnerabilities|PASS|
|P2 code quality|Project source and configs|Run lint, typecheck and production build. Expect clean exit and generated assets|All succeeded. Vite reported 70.79 kB JS and 2.58 kB CSS gzipped|PASS|
|P3 components|jsdom, tests/preview.test.tsx|Toggle twice and try busy and disabled buttons. Expect correct state and blocked clicks|3/3 passed in Vitest and coverage rerun. 60% lines, 81.81% branches including main.tsx in scope|PASS|
|P4 browser|Built assets, tests/e2e/design.spec.ts at 320, 768 and 1440px|Check purple background, Tab focus outline, Enter and Space disclosure and document width|3/3 Edge and 3/3 Chromium passed after browser installation and B01 fix|PASS|

Initial Chromium launch failed before any page assertions because the browser executable was missing. Install the headless shell as documented. For Edge on Windows PowerShell set `$env:PW_CHANNEL='msedge'` in a fresh terminal before running the browser command. Run regressions for each fix. Keep genuine sandbox tests separate from GitHub Actions.
