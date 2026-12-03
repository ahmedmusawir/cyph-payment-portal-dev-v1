<!-- Installed on the customer-feedback-01 branch on 3 December 2026 from the Engineer's Downloads copy `ENGINEER_RETURN_03_CUSTOMER_FEEDBACK_RWO_01_2026-12-02.md` (SHA-256 fac49a53207105f93329d249582cbc5327d42f87d11e401fb4d6cabc5e803532). Content below is unchanged. -->

# Customer feedback repair: engineering return 03

**Date:** 2 December 2026, Asia/Dhaka · **Engineer:** Claudy · **Work order:** CUSTOMER_FEEDBACK_RWO_01 · **First reader:** JARVIS

Return 03 is ready. It applies the Director's rulings and answers every owed item, but one thing is still open and blocks release: **a real paid add has not been proven, and safe routing for it is not established.** The repairs are still two patches in the disposable work lane; both real checkouts are untouched on `main`, with no branch or commit.

Nothing was deployed, applied to DEV or SCRATCH, sent, charged or provisioned. No provider call and no dashboard read was made. The walkthrough sheet is blank.

## Fingerprints

| Item | SHA-256 |
|---|---|
| `CUSTOMER_FEEDBACK_RWO_01_ENGINEERING_RETURN_03.zip` | `d9dae3d2ea9915e2a8b7f69a4bce8d12eaa74f780337bf670598a09c6f9ed670` |
| OwedBook patch, `owedbook_customer-feedback-01_r03.patch` | `8d8f60c23879b998f3654d1c8c5f5f4311bea5c1f01279652ab35edf4ac87077` |
| Account & Billing patch, `account-billing_customer-feedback-01_r03.patch` | `6d4f681e4929e23d7f2ef1073ae1b3490f070c75d385f2ae00842b354779473b` |

Both patches changed since return 02 and both apply cleanly to the verified mains (`ebb8c6b…` and `c7d0314…`; checked, not applied). The return 02 ZIP on disk still matches the fingerprint JARVIS verified.

## Checks run

| Check | Result |
|---|---|
| OwedBook: typecheck, lint, unit tests, production build | Exit 0 each; 569 of 569 tests (409 on main) |
| Account & Billing: same | Exit 0 each; 635 of 635 tests (588 on main) |
| Local rehearsal of migrations 0072, 0073, 0074 | 93 of 93 checks; database-level only |
| Browser-file scan of both builds | Clean; three planted violations caught in each |

## What I did not run

- Any screen in a browser, any keyboard or screen-reader check, Playwright.
- Any real payment, any real email, anything on DEV or SCRATCH, any dashboard read.
- The older integration spec whose quote calls I updated (it needs SCRATCH), the row-security harness, and the original `build-check.mjs`.
- Sign-up creating a profile row with the new write guard: the local database has no sign-up trigger.
- The local sign-in probe: carried from return 02, since the invitation transport did not change.
- `git fetch`, so `origin/main` is not confirmed unmoved.

## One line per item

| ID | Answer |
|---|---|
| RB-1 | A re-added pharmacy now stores what the Owner typed; a build that sends nothing leaves stored values alone. Three database cases pass. |
| RB-2 | Fail closed: if details cannot be saved there is no price, no quote and no payment, and the Owner is told nothing was charged. Eight failure cases assert no invoice or payment call was made. |
| R-1 | The Owner sees removed pharmacies' audit rows, matched by the record's own account. After a transfer, neither the former nor the new Owner sees the other's rows. Store admins are unchanged. |
| R-2 | A Store admin gets no checkout rows (five before, none now); "Pharmacy added" stays listed; the Owner's view and the stored rows are unchanged. |
| RB-5a | Yes: before this return a person could write their own profile row directly, including the email. Demonstrated, then closed with a write guard; email, ID and out-of-rule names are now refused. |
| RB-5b | If the header copy fails to save, the person sees the saved name, is told the header is behind, and Save repairs it. Profile now reads the profile row. |
| RB-5c | A rename writes no audit row, and past rows then read with the new name. Nothing was built; recommendation below. |
| RB-6a | Diff file included: 4 lines removed and 13 added (3 are comments) against migration 0070; every check is byte-identical. |
| RB-6b | Routing assessment included. It found that an add-pharmacy payment event from another environment is never finalized by the receiver, so a shared sandbox is not clean in either direction. |
| S-1 | A quote alone holds no NPI; the hold starts only at confirmation. A failed save leaves nothing behind and a retry works at once. |
| S-2 | Sign-in page titles are one pattern in both apps: "<page> · <app> · Pharmacy Books". |
| S-3 | Build information has four fields; the transport is one of three fixed words; the address needs no session, as before. |
| S-4 | Nothing to build. The customer tester's second pharmacy is a Gate D question. |
| S-5 | Nothing in either app imports the test data folder; a test asserts it. |

## Awaiting ruling

Nothing was built for these.

| # | Item | Recommendation |
|---|---|---|
| P-1 | Rename audit (RB-5c). | Accept as a known limit for alpha. Before production, record renames as audit rows visible to the account Owner. |
| P-2 | How one real paid add is proven before release. | A separate payment sandbox for QA. If not, prove it at Gate D on the throwaway account and say so on the certificate. |
| P-3 | Add-pharmacy payment events are not classified by environment. | Decide with P-2. If the sandbox stays shared, the webhook and invoice metadata need a change under its own ruling. |
| P-4 | Support correction for the customer tester's second pharmacy. | A Gate D step: you supply the details and the authorization. |

The revision running on alpha is still unverified. Nothing in this return assumes it.

## Deployment order, now hard

Migration 0073 must be on the database before the repaired Account & Billing takes traffic. With the fail-closed rule, a database without it refuses every add-pharmacy attempt at the first step.

## Files

- Package: `/home/moose/Downloads/CUSTOMER_FEEDBACK_RWO_01_ENGINEERING_RETURN_03.zip`. Start with `01_START_HERE.md`; `00_CHANGES_SINCE_RETURN_02.md` is the short list of what moved.
- This note: `/home/moose/Downloads/ENGINEER_RETURN_03_CUSTOMER_FEEDBACK_RWO_01_2026-12-02.md`
- Work lane: `/home/moose/NEXTJS/CYBER_PHARMA/ARCHIVE/CUSTOMER_FEEDBACK_RWO_01_WORK/`

Repository records are still not written, because that would edit `main`. Drafts are in the package under `records_for_branch/`. The local test container is removed.

Deployment remains ON HOLD. Q2 and Gate D are not released.

## Glossary

| Term | Meaning |
|---|---|
| Re-add | Paying to bring back a pharmacy that was removed; the same record is restored |
| Fail closed | When something required cannot be done, refuse the whole step instead of carrying on without it |
| Quote | The server's priced offer for adding a pharmacy; it must be confirmed before anything is charged |
| NPI hold | A temporary reservation of a pharmacy's identifier while an add is being paid for |
| Write guard | A database rule that refuses certain changes to a row |
| Profile row | The record holding a person's display name and email, which other people's screens read |
| Header copy | The copy of the name kept on the sign-in record, shown only in the person's own header |
| Transfer | Moving a pharmacy to another account; the seller keeps the old record and the buyer gets a new one |
| Headline row / step | The one audit row listed for an action / a technical row shown only on request |
| Database-level | Driven through the database's own functions with synthetic IDs; not a payment journey |
| Rehearsal | Applying and checking migrations on a throwaway local database |
| Routing | How payment-provider events reach each environment |
| Sandbox | The payment provider's test account; alpha and QA currently share one |
| F02 | The open finding that QA and alpha share that sandbox |
