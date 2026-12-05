# QAM state — production reproof

# Q4 production reproof — Track 1

**Production reproof returned for adjudication.**

**Decision requested through the Director:** QA Lead adjudication of Track 1 on the Rework 01 candidate.

Section 4 covers 23 rows. 3 ADJUDICATE, 16 PASS, 4 RECORDED. The separate consolidated matrix preserves the latest evidence for all 55 Track 1 IDs and identifies the bound candidate and mode for each observation.

## Entry and identity

Started 2026-12-04T11:44:53+06:00. Closed 2026-12-04T11:57:46+06:00.

- OwedBook, qa/customer-feedback-01, 2c1ee17bacd5b8adb130997b50bf54288190acae. Q4 content manifest 36cf15b137e4445c619e480f27d56e248d57d78f87a575bfba7347261a00754d.
- Account & Billing, qa/customer-feedback-01, fabfaea11d73a418d010aa19c555dca3fd7677c4. Q4 content manifest bff318f99c2cd666bb065ea3a95123d2c34043a0bce6629129996509e368e3c2.
- Both matchers passed. Reused the verified npm run build outputs via next start. Both prior listeners were absent at entry and the matched production outputs were restarted. Both npm run build receipts were exit 0. One real local Mailpit sign-in succeeded in each app. No development process was started.
- Only the certified-main OwedBook full-SHA comparison export was newly built, from ebb8c6b194b3634dab95f8b4995bab2435bc5dca with its own locked install and npm run build. It ran in production for D-1.
- Both worktrees remain free of tracked changes and Account & Billing has the same 11 untracked QA ZIPs. Real environment files were not read. The walkthrough and Engineer workspaces were untouched.

