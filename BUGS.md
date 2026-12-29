# Defect register

## B01 · Module 02 · P4 · Low · Resolved locally

After a missing browser interrupted the first Windows Playwright run, starting the suite again failed on occupied port 4173. The npm wrapper left the Vite child listening after teardown. Changed the preview command to launch Vite through Node directly and moved the test server to 4174. Stopped the identified stale preview. Edge and Chromium ran consecutively on 4174 and both exited successfully. Repeat the two runs to check port release.

No application defects observed in Module 01. No implementation has been tested. Research gaps are tracked in [research](docs/research.md).

For each real issue record ID, test ID, module, severity, steps, expected and actual behavior, root cause, correction, regression evidence and current status.
