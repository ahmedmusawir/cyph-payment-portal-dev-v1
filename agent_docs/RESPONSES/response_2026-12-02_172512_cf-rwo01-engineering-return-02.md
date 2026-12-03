<!-- Installed on the customer-feedback-01 branch on 3 December 2026 from the Engineer's Downloads copy `ENGINEER_RETURN_02_CUSTOMER_FEEDBACK_RWO_01_2026-12-02.md` (SHA-256 21e17879e34eba44fd1e54eced9bd97589d58401fb48d64faa902eda58681aba). Content below is unchanged. -->

# Customer feedback repair: engineering return 02

**Date:** 2 December 2026, Asia/Dhaka · **Engineer:** Claudy · **Work order:** CUSTOMER_FEEDBACK_RWO_01

Return 02 is ready for review. It answers EC-1 to EC-16 and G-4, applies rulings D-1 to D-17, and adds the scope those rulings opened. The repairs are still two patches in the disposable work lane; both real checkouts are untouched on `main`, and no branch or commit exists (D-1).

Nothing was deployed, applied to DEV or SCRATCH, sent, charged or provisioned. The walkthrough has not happened; its sheet is blank.

## Fingerprints

| Item | SHA-256 |
|---|---|
| `CUSTOMER_FEEDBACK_RWO_01_ENGINEERING_RETURN_02.zip` | `348a84d3ae0cbeb166d153f0990134c6dc6ac83200d98a5d6d04f75ac2f4bf69` |
| OwedBook patch, `owedbook_customer-feedback-01_r02.patch` | `fc6db9211ee1c830a8468cd79b58eaf0c5f0c24c94af1f5cf100aa011b434ecc` |
| Account & Billing patch, `account-billing_customer-feedback-01_r02.patch` | `e6400fd3edce8fbbdf27b31f3e15e0c678a73a581e5f230e9359e771cdce6bcc` |

Both patches changed since return 01 and both apply cleanly to the verified mains (`ebb8c6b…` and `c7d0314…`; checked, not applied). The package has a file-by-file fingerprint index.

## Checks run

| Check | Result |
|---|---|
| OwedBook: typecheck, lint, unit tests, production build | Exit 0 each; 559 of 559 tests (409 on main) |
| Account & Billing: same | Exit 0 each; 627 of 627 tests (588 on main) |
| Local rehearsal of migrations 0072, 0073, 0074 | 71 of 71 checks; database-level only, no payment provider |
| Browser-file scan of both builds | Clean; three planted violations caught in each |
| Local sign-in service probe | Four cases, including the reverse order |

Per-test listings and exit codes are in the package this time.

## What I did not run

- Any screen in a browser, any keyboard or screen-reader check, Playwright.
- Any real email, any payment-provider call, anything on DEV or SCRATCH.
- The row-security harness, `dev-verify`, and the original `build-check.mjs` (it installs packages and is pinned to the real checkouts).
- The build now on alpha against migration 0072: I cannot name its revision from here.
- `git fetch`, so I have not confirmed `origin/main` has not moved.

## EC answers, one line each

| ID | Answer |
|---|---|
| EC-1 | Migration 0064 line 235 does return `attempt`. The fallback of 0 is removed, and two real claims on the local database give keys ending `/1` and `/2`. |
| EC-2 | A refused send says "use Resend"; a 5xx or timeout says check the inbox first, because a resend replaces the earlier link. Timeout is tested. |
| EC-3 | Dedicated mail now needs `INVITATION_TRANSPORT=dedicated` and the key; `/api/build-info` reports the transport as a word. |
| EC-4 | The "1" was the deliberately throttled sign-in request, not link generation. In the reverse order the mint is not refused and the link works. |
| EC-5 | Pharmacy name 120 characters, inviter name 80, subject at most 156. An address-like name stays plain text that a mail app may auto-link. |
| EC-6 | A test names the only server modules allowed to mint a link or read the mail key, with six planted violations caught; the test hook refuses outside tests. |
| EC-7 | A Store admin gets the requester's name only: no email, no error code, no checkout detail. Checkout rows do fall in a first pharmacy's Store admin scope and stay empty. |
| EC-8 | Proven across 16 views. It found a real gap (steps of a removed pharmacy's add with no outcome row), now fixed. |
| EC-9 | Period-end removal reads "Store removed" by System. A re-add reads "store added" once; it wrongly read "removal cancelled" before, now fixed. An expired add names the Owner as requester and the System as doer. |
| EC-10 | Callers listed. The certified build's wording code reads a 0072 database without failing. The alpha revision is unverified. |
| EC-11 | The email comparison is null-safe. |
| EC-12 | Scan run on both builds, clean. My return 01 description was wrong: it reads browser files only, so no count needed raising and none was. |
| EC-13 | Seven screens show an instant; all render on the server first, none prints an instant in server HTML. Tests added. |
| EC-14 | The unverified sentence is removed from the template; the plan says it was seen on a local copy, not on DEV. |
| EC-15 | All three local containers are removed and the port is free. |
| EC-16 | Walkthrough check 3 now has the resend case and the D-15 pass condition. |
| G-4 | "Helper" is an account label, not a role. The handoff is corrected. |

## Scope added by the rulings

- **Added-pharmacy details (D-4):** the add form, the quote route, the server and migration 0073. Required as at signup. The pricing call is unchanged. A support-only correction function is prepared and was run only on a synthetic local pharmacy.
- **"Your name" (D-5):** a Profile field, a new route and migration 0074. Own row only.
- **Member denial (D-7):** an explicit page with a way back instead of a silent redirect.
- **Finish signing in (D-8):** one sentence of explanation in both apps; the button keeps its name.

Return 01's statement "no API route changed" no longer holds. Every API, server and database change is declared in the implementation summary.

## Awaiting ruling

Nothing was built for these.

| # | Item | Recommendation |
|---|---|---|
| R-1 | A removed pharmacy's audit rows are invisible to its Owner, so "Store removed" cannot be seen until the pharmacy is added back. Existing behaviour, found by the period-end rehearsal. | Let the Owner's audit include their own removed pharmacies. |
| R-2 | A Store admin of a first pharmacy still sees generic "Record changed: checkout" rows. D-11 forbids giving them the detail needed to reclassify those. | Leave those rows out of the Store admin's view. |
| R-3 | Invitation content risk (D-10) before non-alpha use. | Carry to production readiness. |

## Files

- Package: `/home/moose/Downloads/CUSTOMER_FEEDBACK_RWO_01_ENGINEERING_RETURN_02.zip`. Start with `01_START_HERE.md`.
- This note: `/home/moose/Downloads/ENGINEER_RETURN_02_CUSTOMER_FEEDBACK_RWO_01_2026-12-02.md`
- Work lane: `/home/moose/NEXTJS/CYBER_PHARMA/ARCHIVE/CUSTOMER_FEEDBACK_RWO_01_WORK/`

Repository records (session files, response logs, changelog) are still not written, because that would edit `main`. Drafts are in the package under `records_for_branch/`.

Deployment remains ON HOLD. Q2 and Gate D are not released.

## Glossary

| Term | Meaning |
|---|---|
| Actor | Who wrote an audit row: a signed-in person, or the system |
| Requester | The person recorded on a row as having asked for the action |
| Step | An audit row shown only under "Include views and system steps" |
| Headline row | The one row listed in the default view for a customer action |
| Dispatch claim | The database step that counts and limits invitation sends and numbers each attempt |
| Mint | To create a one-time sign-in link |
| Hosted transport | The generic sign-in email used for invitations today |
| Dedicated transport | The new invitation email the app writes and sends itself |
| Rejected / unconfirmed | The mail service refused the message / gave no clear answer, so it may have been sent |
| Database-level | Driven through the database's own functions with synthetic IDs; not a payment journey |
| Rehearsal | Applying and checking migrations on a throwaway local database |
| Planted violation | A deliberately bad file added to a copy, to show a check catches it |
| Canary secret | A fake secret value used in a build so a leak would be visible |
| Work lane | The disposable copy of both repositories where the repairs were built |
| Support correction | The prepared, recorded way for support to fill an existing pharmacy's missing details |
| F02 | The open finding that QA and alpha share one payment sandbox |
