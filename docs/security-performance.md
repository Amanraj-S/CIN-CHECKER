# Security controls

## Intelligent CSV Import

Measured in local Chrome 159.0.8154.113 on Windows with Node 25.2.0. `npm run benchmark:csv` builds the parser separately, warms each case four times, then records 20 timings for parse + column detection + shared validation. The synthetic file has five columns (serial, illustrative name, ID, city and status), mixed CIN/LLPIN/invalid content, and either all distinct IDs or ten repeating IDs. Timings are milliseconds.

|Records|Distinct IDs median / p95 / max|Ten repeating IDs median / p95 / max|
|---|---|---|
|100|1.60 / 3.10 / 3.30|1.15 / 2.20 / 2.60|
|1,000|10.45 / 11.60 / 12.20|9.05 / 10.90 / 11.00|
|10,000|97.05 / 111.30 / 143.60|94.20 / 107.80 / 108.50|

The measured end-to-end local processing stayed below the existing 1-second p95 target for 10,000 IDs. The test data did not reach the 5 MB file-size limit, and the benchmark does not measure slow storage, memory pressure, physical phones or assistive technology. The parser caps the file at 5 MB, columns at 100 and cells at 20,000 characters. It does not use a Web Worker because this run did not show a need for one.

CSV text stays in the page. Parsing, column scoring, validation and result export make no file-upload request. The parser treats formulas and HTML as text. React renders imported values as text, and the existing exporter still neutralizes formula-like cells. No raw CSV is written to logs or browser storage. The deterministic score is documented in [README](../README.md#import-a-csv) and [DECISIONS](../DECISIONS.md).

## Module 10

Windows reference laptop, Intel Core i5-13420H, 16 GiB, Balanced plan, Node 25.2, Chromium 161.0.8219.4. Module 10 working tree based on 0cddb89. Run node scripts/benchmark.mjs after installing Playwright Chromium. Vite bundles three domain modules in memory. Each browser measurement uses four warmups and 20 observations in milliseconds. The script rotates a private company, LLP and malformed company and verifies counts. Repetition cycles through ten IDs.

|Rows|Distinct median / p95 / max|Repeated median / p95 / max|Validation target|
|---|---|---|---|
|100|0.50 / 0.90 / 1.90|0.35 / 0.60 / 0.80|50 ms|
|1,000|2.80 / 3.60 / 3.90|2.40 / 3.20 / 3.70|150 ms|
|10,000|19.90 / 27.00 / 27.10|13.25 / 23.10 / 25.00|1,000 ms|

At 10,000 distinct IDs, filtering by aaa- took 2.70 / 3.30 / 5.20 ms and CSV generation took 40.65 / 54.10 / 55.70 ms. A single malformed line of two million letters took 5.60 / 7.70 / 7.70 ms. The earlier distinct 10k baseline was 17.55 / 25.30 / 26.30 ms. The variation gives insufficient evidence for a speedup. Rendering stays bounded at 25 rows. The final build measured 84,558 compressed asset bytes.

### Lighthouse

Lighthouse 13.9.1 against the production Vite preview homepage on loopback with Chromium's direct connection and HTTPS upgrades disabled for local HTTP. Three runs per default simulated mobile and desktop profile. Scores and LCP below are lab results.

|Profile|Performance|Accessibility|LCP in ms|Median performance / accessibility / LCP|
|---|---|---|---|---|
|Mobile|92, 95, 97|100, 100, 100|769, 767, 760|95 / 100 / 767 ms|
|Desktop|100, 100, 100|100, 100, 100|215, 213, 210|100 / 100 / 213 ms|

All medians meet the 90 performance, 95 accessibility and 2.5 second LCP targets. Physical phone and field results require separate measurement.

Module 07 implements the registry controls below. Site-wide hardening, cross-instance tests and deployment review remain open.

The local adapter checks the loopback socket and Host. The handler compares Origin, rejects extra fields and requires a test prefix with a 48-character hexadecimal token. Only format-valid CINs and LLPINs are sent, after an explicit user click, to FileSure's fixed sandbox endpoint. FileSure determines sandbox membership. The upstream body limit is 2 MiB. Each process admits ten requests per rolling minute with two in flight and observes provider Retry-After locally. No persistent storage or automatic retries. Origin checks alone cannot prevent scripted abuse.

Public access defaults off. Before setting FILESURE_PUBLIC_SANDBOX_ENABLED to true, obtain public display permission and test [Vercel Firewall SDK rules](https://vercel.com/docs/vercel-firewall/vercel-waf/rate-limiting-sdk) cin-client (client IP, ten/minute) and cin-shared (constant key sandbox, sixty/minute). Missing rules and errors block transport. Confirm plan, region scope, provider-wide limits and log redaction first. Per-process limits and regional counters cannot guarantee a worldwide ceiling. Keep disabled if these checks fail.

|Risk|Proposed control|Verification|
|---|---|---|
|Unintended disclosure|Keep input in memory, no analytics payload, URL parameters, persistence or raw logs. Send one explicit selection only. Disable response caching.|Inspect network, browser storage, URL and platform logs.|
|Paid usage or proxy abuse|Server-only FILESURE_API_KEY in Vercel secret settings. Placeholder only in .env.example. No VITE_ secrets. Permit test prefix only and verify mode during private setup. Fixed HTTPS host, GET path, encoded sample and no redirects.|Inject synthetic live/unknown keys and assert zero outbound calls. Check built files and source maps.|
|Resource exhaustion|Accept same-origin JSON POST only, enforce 1 KiB streamed body ceiling before strict Zod parsing. Validate actual bytes even without Content-Length. Use shared edge quotas per trusted client and per deployment plus bounded upstream concurrency. Fail closed if controls missing.|Exercise oversize, chunked and parallel calls across instances. Confirm Vercel plan supports required controls before enabling.|
|Bad upstream|Bound response size, abort at 5 s, validate schema and ID, expose minimal data. Use generic errors and no stack traces.|Test corrupt, wrong-ID, slow, null and denied responses.|
|Script injection|Render plain text via React. No HTML injection. Plan same-origin CSP for script, style and connect, deny objects, base changes and framing. Set nosniff, no-referrer, restrictive Permissions-Policy and HTTPS transport policy after domain review.|Test hostile rows, production headers and blocked external scripts.|
|Spreadsheet formulas|Quote and escape every CSV cell. Neutralize formula prefixes including =, +, -, @ and leading control characters after whitespace checks. Preserve raw text inside the app.|Open adversarial fixtures in supported spreadsheet clients. Verify zeros and re-import behavior.|
|Supply chain|Lock versions, review lifecycle scripts and audit before release. No real secrets in CI.|Clean install, dependency audit, staged diff and artifact scan.|

## Module 09 controls

Production Vercel responses and the local production preview set CSP, nosniff, referrer, permissions and frame headers. The Vercel policy also requires HTTPS. The asset audit checks built JavaScript and CSS for server credential markers and applies a 100 KiB combined gzip budget. It does not scan deployment logs or Vercel project settings.

See [OWASP CSV guidance](https://owasp.org/www-community/attacks/CSV_Injection) and [API resource limits](https://owasp.org/API-Security/editions/2023/en/0xa4-unrestricted-resource-consumption/). Ignore patterns do not protect already tracked files. A test prefix alone cannot authenticate a key. Platform logs and public display rights require separate verification.

## Measurement protocol

Aim for linear parsing with a Map, one pass over matches per filter change, paged rendering and deferred export. Measure a production build with performance.now around parsing alone, separate from paint. Warm up, then record median, p95 and max over 20 runs for mixed and duplicate-heavy batches. Target p95 below 50 ms for 100, 150 ms for 1,000 and 1 s for 10,000. Record laptop CPU, RAM, OS, browser, power mode, commit and fixture mix. Also measure filter and CSV latency, long lines and cancellation. Consider a worker only after observed blocking.

Run mobile and desktop Lighthouse three times on a production preview. Record median performance (goal ≥90), accessibility (≥95) and LCP (under 2.5 s), bundle transfer and throttling settings. Lab measurements cannot establish field performance.

## Module 03 parser measurements

Windows build 26300, Intel Core i5-13420H, 16 GiB, Node 25.2.0. Built src/domain/batch.ts as an in-memory minified ES module via Vite, isolated from the React entry. Timed validateBatch with performance.now after four warmups, 20 calls per case. Each mix rotates a valid private company, an LLP and a CIN with two malformed fields. Increment zero-padded serials by row index for distinct input, or use the index modulo ten for heavy repetition. Check row, invalid and duplicate counts after each measurement. p95 is sorted observation 19 of 20.

|Rows|Distinct median / p95 / max (ms)|Ten identifiers median / p95 / max (ms)|
|---|---|---|
|100|0.33 / 0.51 / 3.80|0.36 / 0.45 / 1.57|
|1,000|2.90 / 4.79 / 10.47|2.14 / 3.37 / 3.67|
|10,000|27.19 / 32.91 / 36.38|18.99 / 24.03 / 25.38|

Local parsing met all three timing targets in this run. Browser rendering, phone memory use and power profile remain unmeasured. Repeat in the integrated browser during Module 10 before revising the batch budget or adding a worker.
