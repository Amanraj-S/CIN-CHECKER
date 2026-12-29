# Defect register

## B07 · Intelligent CSV Import · Resolved

The first test run exposed two edge cases: previous/current CIN columns with one record were not marked ambiguous, and the parser counted a header against the 10,000 data-record budget. Detection now requires manual choice for historical pairs, and the file reader allows one header while the UI enforces the data-record limit. CSV-13, CSV-15, CSV-32 and CSV-33 cover the regressions. Final status is based on the last test run recorded in TESTING.md.

## B06 · Module 10 · Resolved

With multiple pages of results, axe flagged the abbreviated previous-page label in the 320px view. Use Previous with a visually hidden page suffix, allow wrapping and hide the decorative arrow on narrow screens. The expanded results scan passed after rebuilding. Keyboard pagination reached page 400 and returned to page 399.

## B05 · Module 07 · Low · Resolved

Running the new browser suite while npm run dev was open at port 5173 stopped Playwright before the first test. Vite's project lock applied even on a separate port. The test server now uses its own cache, port, test mode and invalid key with the CLI lock bypass limited to this test process. All six Chromium checks passed alongside the existing development session.


## B04 · Module 06 · Medium · Resolved

The unfinished dashboard called validateBatch for both summary and display, kept stale results on edits and rendered the full list. Reproduction by code inspection of the initial submission and edit handlers. The expected behavior is a single pass, immediate invalidation and bounded rendering. Input now shares one batch with App, clears it on edits and Results slices 25 records. R01 verifies edit reset and R05 verifies 25 visible rows for 10,000 IDs.

## B03 · Module 05 · H5 · Medium · Paste mitigation verified in Chromium

Playwright fill with 10,000 mixed lines timed out after 30 seconds before submission. Direct keyboard insertion also stalled during investigation. The delay occurred in Chromium text insertion. The underlying browser cause remains unresolved. For large plain-text paste events the form now replaces the selected range in one operation. A simulated paste into existing text produced the expected 10,000 valid rows, followed by a successful clear. The original automated fill path bypasses paste and remains a limitation. Verify real clipboard and undo behavior during device testing.

## B02 · Module 04 · Medium · Resolved

In Q1, replace the first four characters of the assignment CIN with ABC- to produce ABC-10MH1973PLC019786. The classifier chose the LLPIN prefix rule first and reported length and serial problems. The remaining CIN fields still aligned, so the expected diagnostics were listing and industry. The classifier now gives 21-character inputs priority and the CIN parser checks every segment. Both versions reject the malformed input. The regression failed before the fix and passed in the full rerun. See [CIN tests](tests/cin.test.ts).

## B01 · Module 02 · P4 · Low · Resolved locally

After a missing browser interrupted the first Windows Playwright run, starting the suite again failed on occupied port 4173. The npm wrapper left the Vite child listening after teardown. Changed the preview command to launch Vite through Node directly and moved the test server to 4174. Stopped the identified stale preview. Edge and Chromium ran consecutively on 4174 and both exited successfully. Repeat the two runs to check port release.

No application defects observed in Module 01. No implementation has been tested. Research gaps are tracked in [research](docs/research.md).

For each real issue record ID, test ID, module, severity, steps, expected and actual behavior, root cause, correction, regression evidence and current status.
