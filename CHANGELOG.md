# Changelog

## Netlify hosting

Netlify now serves the static site and handles `POST /api/registry` through a Netlify Function. FileSure determines sandbox coverage for each selected, format-valid CIN or LLPIN. The server rejects redirects and keeps the sandbox key in the function environment. See [Netlify hosting](README.md#netlify-hosting).

## Cloudflare hosting (superseded)

Moved the same-origin FileSure sandbox route to a Worker with static assets and a SQLite-backed Durable Object for shared limits. Credentials stay in runtime secrets. Public lookup defaults off.

## Intelligent CSV Import

Added local CSV upload with comma, semicolon and tab parsing, a five-record preview, headerless support, mixed and complementary CIN/LLPIN detection, manual column choice, missing-cell preservation and CSV source metadata in results and exports. Added file and record safeguards without changing CIN or LLPIN validation rules.

## Module 11

Added first-use recovery and clipboard browser journeys. Recorded the complete 11-test Chromium regression run in MODULE-11-TEST-SUMMARY.md.

## Module 10

Improved results focus visibility, phone filter text size, card actions and pagination. Added a repeatable Chromium timing script and measured bulk processing and Lighthouse scores.

## 2026-12-29 · Module 08

Added result search, format and entity filters, three duplicate views and CSV download for all matching lines. Filtering returns to page one and preserves input order.

## 2026-12-29 · Module 07

Added an optional FileSure sandbox action for two published IDs, server-only credentials, bounded requests, response validation, separate registry messages, an MCA link and isolated regression tests. Updated sample data and privacy copy. Public access remains disabled.

## 2026-12-29 · Module 06

- Set the maximum to 10,000 nonblank IDs and revised over-limit guidance.
- Added paginated format results, mobile cards, original text, repeat markers, all issues, CIN and LLPIN details and individual copy.
- Added dashboard tests and local screenshots.

## 2026-12-29 · Module 05

- Replaced the palette preview with the responsive input page, keyboard-accessible format guide and local validation feedback.
- Added numbered lines, protected sample replacement, clear, privacy copy and a large-paste handler.
- Updated component and browser tests and captured desktop and mobile screenshots.

## 2026-12-29 · Module 04

- Added 79 validation cases covering field boundaries, decoded labels, Unicode, calendar rollover, duplicates and resource limits.
- Fixed incorrect LLPIN guidance for a 21-character CIN with a damaged prefix (B02).
- Recorded the initial failure, regression results and V8 coverage in TESTING.md.

## 2026-12-29 · Module 03

- Added local CIN and LLPIN parsing, historical area labels, type decoding, field diagnostics and warnings for unknown codes.
- Added batch input limits, physical line tracking, first-occurrence links and separate totals for validity and duplicates.
- Added focused domain tests, source records, measured parser timings and examples for reviewers.

## 2026-12-29 · Module 02

- Added the React and TypeScript preview, shared Tailwind styles and Lucide button states.
- Configured Vite, a locked npm install, ESLint, Prettier, Vitest, Testing Library, Playwright and GitHub Actions.
- Documented local setup, browser prerequisites and verification results.

## 2026-12-29 · Module 01

- Established evidence for domestic identifiers, historical cases and the public FileSure test contract.
- Proposed browser and function boundaries, interface tokens, performance targets and security checks.
- Added review gates, traceability, test plan, contributor rules, ignore patterns and an empty transcript directory placeholder.
- No runtime changes.
