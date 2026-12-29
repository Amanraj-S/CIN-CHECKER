# Module 11 Playwright test summary

Run date: 2026-12-29  
Browser: Chromium 161.0.8219.4  
Command: `npm run test:e2e -- --workers=1 --reporter=line`  
Result: **11 passed, 0 failed**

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
