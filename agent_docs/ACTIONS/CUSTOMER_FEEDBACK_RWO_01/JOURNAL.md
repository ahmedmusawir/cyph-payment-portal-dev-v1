# Journal: CUSTOMER_FEEDBACK_RWO_01

Append-only. Entries for 2 December 2026 are the journal drafts from each engineering return, installed unchanged on 3 December 2026.

## 2026-12-02 16:05 Asia/Dhaka — CUSTOMER_FEEDBACK_RWO_01, engineering return 01

- **Trigger:** Coach's customer walkthrough of 1 Dec 2026 (10 of 13 sections done; APP-001, APP-002, APP-003 and twelve usability findings), run on an older alpha build.
- **Direction:** the Director ordered the findings fixed or explicitly dispositioned before any deployment. The former deployment date is not a release authorization.
- **Recon:** read-only report returned 2 Dec 2026 on mains `c7d0314` (Account & Billing) and `ebb8c6b` (OwedBook).
- **Scope amendment (Director, 2 Dec 2026):** audit migration and read/display changes; dedicated invitation email and its deployment configuration; viewer's timezone for billing and removal instants. These amend the ABM007_FINAL branding-only protected-path restrictions for this repair scope only. No deployment, DEV apply, commit, push, merge, secret provisioning, shared configuration change or external send was authorized.
- **Engineering:** repairs built and checked in a disposable lane; delivered as two patches. Outcomes per item are in `02_FINDING_DISPOSITION.md`. Not built and returned for decision: CF-07, part of CF-06, part of CF-08, CF-14, CF-15, sign-in subject in CF-05.
- **Checks:** OwedBook 462 of 462 unit tests, Account & Billing 606 of 606; typecheck, lint and production build clean in both; migration 0072 rehearsed on a local database, 27 of 27. No browser, no end-to-end, no shared environment.
- **State of Git:** both checkouts on `main`, unchanged. No branch, no commit. The 11 retained QA ZIPs untouched.
- **Standing rules kept:** deployment ON HOLD. Only a certified `qa/` branch may merge to `main`; an engineering branch never does. The wrong-branch incident (OwedBook PR #15, corrected by #16) is the reason the source branch, full SHA and QA evidence are checked before any merge. Earlier Gate Q certification covers its exact pair only; these changes need new adjudication and binding. Gate D remains OPEN and still includes AM-21 and every repaired behaviour that needs deployed proof.
- **Next:** Director creates the branches and applies or commits the patches; Director walkthrough; Friday's independent QA; decisions 1 to 9.

## 2026-12-02 (evening) Asia/Dhaka — CUSTOMER_FEEDBACK_RWO_01, engineering return 02

- **Trigger:** the QA Lead's Q1 review of return 01 (verdict NOT READY FOR Q2; EC-1 to EC-16, G-1 to G-4) and the Director's rulings D-1 to D-17 of the same day.
- **Scope after the rulings:** everything in return 01, plus added-pharmacy details (D-4), "Your name" (D-5), an explicit Member denial (D-7), an explanation on the sign-in button page (D-8), explicit enablement for dedicated invitation mail (D-3), and least-privilege audit fields for Store admins (D-11).
- **Engineering:** corrected and extended in the disposable lane; delivered as two reissued patches. Three forward migrations: 0072, 0073, 0074.
- **Found by the new checks and fixed:** steps of a removed pharmacy's add shown without their outcome row; a re-added pharmacy reading "removal cancelled".
- **Corrected from return 01:** my description of the bundle scan was wrong (it reads browser files only); the sentence "a genuine scheduler row still reads System" was too broad.
- **Checks:** OwedBook 559 of 559 unit tests, Account & Billing 627 of 627; typecheck, lint and production builds clean; local rehearsal 71 of 71; browser-file scans clean with planted violations caught. No browser, no end-to-end, no shared environment, no payment provider, no external mail.
- **State of Git:** both checkouts on `main`, unchanged. No branch, no commit. The 11 retained QA ZIPs untouched.
- **Awaiting ruling:** R-1 (a removed pharmacy's audit rows), R-2 (generic checkout rows in a Store admin's audit), R-3 (invitation content risk before non-alpha use).
- **Standing rules kept:** deployment ON HOLD. Q2 and Gate D not released. Only a certified `qa/` branch may merge to `main`; an engineering branch never does (the OwedBook PR #15 and #16 incident is why). Earlier certification covers its exact pair only. F02 stays open. Gate D still includes AM-21 and every repaired behaviour that needs deployed proof.
- **Next:** QA Lead reviews return 02; Director cuts the branches and applies or commits the patches; records installed on the branches; Director walkthrough on the committed candidate; then Q2 when released.

## 2026-12-02 (late) Asia/Dhaka — CUSTOMER_FEEDBACK_RWO_01, engineering return 03

- **Trigger:** the QA Lead's review of return 02 (EC-1 to EC-16 and G-4 accepted; RB-1 to RB-6 and S-1 to S-5 open) and the Director's rulings of the same day (RB-1 option A, RB-2 fail closed, R-1 Owner only, R-2, R-3 carried, the five choices, D-8 wording confirmed, RB-5, RB-6).
- **Integrity:** the return 02 ZIP fingerprint `348a84d3…f4bf69` was verified by JARVIS. Return 02 is kept unchanged.
- **Engineering:** corrected in the disposable lane; delivered as two reissued patches. Re-add keeps typed details; the purchase fails closed when details cannot be saved; the Owner sees removed pharmacies' audit history; Store admins get no checkout rows; a write guard closes a demonstrated gap on the profile table.
- **Found and reported:** before this return, a signed-in person could rewrite the email on their own profile row (RB-5a). Add-pharmacy invoice events are not classified by environment, so a shared payment sandbox is not clean for a paid add (routing assessment).
- **Checks:** OwedBook 569 of 569 unit tests, Account & Billing 635 of 635; typecheck, lint and production builds clean; local rehearsal 93 of 93 (database-level); browser-file scans clean with planted violations caught. No browser, no end-to-end, no shared environment, no payment provider, no external mail.
- **State of Git:** both checkouts on `main`, unchanged. No branch, no commit. The 11 retained QA ZIPs untouched.
- **Awaiting ruling:** rename audit policy; how one real paid add is proven before release; environment classification for add-pharmacy events; support correction for the customer tester's second pharmacy.
- **Not proven and still required before release:** one real sandbox paid activation with details.
- **Unverified:** the revision running on alpha.
- **Standing rules kept:** deployment ON HOLD. Q2 and Gate D not released. Only a certified `qa/` branch may merge to `main`; an engineering branch never does. F02 stays open.
- **Next:** the package goes to JARVIS first; then the QA Lead's review; then the Director cuts the branches.

## 2026-12-03 Asia/Dhaka — W-1 answer, QA sandbox configuration, records installed

- **W-1 (read-only):** no legitimate writer of `public.profiles` is blocked by migration 0074's write guard. The sign-up trigger that creates profile rows comes from the baseline, outside the migration chain; DEV recorded it present at the 0060 apply. Director ruling of 3 Dec records this.
- **Stripe answers (read-only):** Account & Billing pins API version `2026-04-22.dahlia`; alpha's endpoint is recorded at `2025-01-27.acacia`. Minimum QA sandbox configuration returned: one graduated USD monthly price (9900 then 4900 cents), one restrictive portal configuration, seven snapshot events at `2025-01-27.acacia`, seven Stripe and Supabase settings. The QA webhook destination was left unresolved in that answer.
- **Director rulings of 3 Dec:** renames accepted for alpha as a known limitation; the add-pharmacy event routing defect is an open follow-up after this release; payment proof on a separate QA sandbox with SCRATCH, migration and security checks on an isolated local stack; catalogue coupon and promotion code in the QA sandbox only, `APA_PROMOTION_CODES` unset; the Director's walkthrough runs alongside Q2 Track 1 (amends D-17).
- **Branches:** the Director applied and committed the Return 03 patches on local `customer-feedback-01` branches: OwedBook `513c9bb6ab1ee139335ca6df96dc3955153a7851`, Account & Billing `3665efa7691b57ae1d7c321496f42bb312eadad3`. The Engineer checked each committed file against the patched files of Return 03: 46 and 27 files, no difference. Neither branch is pushed.
- **Records:** installed by the Engineer as files; the Director commits them. The final candidate SHA is that records commit.
- **Not established:** no browser run, no provider-backed journey, no real email, nothing applied to DEV or SCRATCH. One real paid add remains required before release.
- **Standing rules kept:** deployment ON HOLD. Q2 and Gate D not released. Only a certified `qa/` branch may merge to `main`. F02 stays open.

## 2026-12-03 (evening) Asia/Dhaka — walk stack and Rework 01

- **Walk stack:** built for the Director's walkthrough on the candidate commits; all hand-over checks passed; W-D1 (pharmacy-details save judges quote expiry by real time under a simulated clock) recorded for adjudication.
- **Rework 01 (Director's exception to the hold, two findings only):** T1-F-01 repaired by moving `cleanName` and its `NAME_MAX` into `src/server/profileName.ts`; the webpack production build that failed now passes. T1-F-02: the request line came from Next's development request log; `logging.incomingRequests.ignore` set in both apps for the confirmation address; production `next start` writes no request line. Real email-link sign-ins and an invitation acceptance completed after the change on a local stack.
- **Remaining risks reported:** the hosting platform's request log (not determinable from the deployment files); Next's development trace file `.next/dev/trace` records request addresses with their query (development only, kept out of Git and of the image).
- **State:** repairs uncommitted on `qa/customer-feedback-01` in both checkouts; the QA Executor verifies before anything is committed. Deployment ON HOLD; Q2 Track 2 and Gate D not released.
