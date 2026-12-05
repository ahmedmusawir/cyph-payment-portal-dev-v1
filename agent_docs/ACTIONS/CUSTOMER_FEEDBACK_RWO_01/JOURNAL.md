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

## 2026-12-05 Asia/Dhaka — Gate D PASS WITH FOLLOW-UP; engineering closeout records

- **Verdict:** QA Lead's Gate D verdict, revision 2, 5 December: **PASS WITH FOLLOW-UP.** The accepted Gate D sheet is installed byte for byte beside this journal as `CUSTOMER_FEEDBACK_RWO_01_GATE_D_SHEET.md` (SHA-256 `d2688dfb2e58a5d956b1ef02c48579cc4500c0abff6769147e914723179c05ad`, equal to the Downloads source). The QA Executor installs the verdict, the Gate Q certificate and Amendment 01 in `QAM/`.
- **DEV apply of 0072–0074.** The receipts are in OwedBook, in `agent_docs/ACTIONS/APBM-007B-CYBER-PHARMA/EVIDENCE/apply/dev-apply-0072-0074/`: 8 files, untracked until the closeout commit. The QA Lead accepted these findings as the confirmation required for closeout.
  - `forward-apply-1796372108215.json`: status PASS. It committed `0072_customer_feedback_audit_requester.sql`, `0073_customer_feedback_store_details.sql` and `0074_customer_feedback_profile_name.sql`, from 14:14:56 to 14:15:08 on 4 December.
  - `guard-post.json`: ledger 74, an unchanged ordered prefix, last 0074. Every one of the 12 `preservation_equal` comparisons is true. No table lacks row security. `test_context_enable_on_dev` was refused (42501). There is one deployment identity.
  - `catalog-after.json` (byte-identical to `catalog.json`): 108 functions, 34 tables, 14 policies, ledger 74. The 5 new functions are the five the deployment bundle names, and none was removed. `catalog-before.json`: 103 functions, with the fingerprint of DEV's post-0071 state (`849b7699…`).
  - `compat-rolled-back.json`: no scope differences. Members 21 equal the expected 21. Every tally is `ok`.
  - `guard-preflight.json`: ledger 71; the inventory equals the manifest (74). `ready` false and `ledger_0001_0060_unchanged` false are by design (bundle §1.6 2b). They were equally false at the 0070 and 0071 applies.
  - `migration-inventory.json`: equal to the bundle's expected 74-entry manifest (`310767f1…d873`). The 0072–0074 hashes equal the committed files.
  - No stop condition (S-1 to S-9) was met.
  - Not kept: console output (the three `Committed` lines and the `dev-verify` lines). The receipts above carry the same results.
  - Local secret scan of the folder: clean. The only hits are Postgres grant entries naming the `service_role` role.
- **Deployment, as recorded:**
  - *Verified, from the QA Lead's build-information reads of 5 December:* OwedBook reports revision `2c1ee17bacd5b8adb130997b50bf54288190acae` with invitation transport `dedicated`. Account & Billing reports revision `fabfaea11d73a418d010aa19c555dca3fd7677c4`. Both equal the Gate Q certificate.
  - *Verified, from the Director's Gate D observations in the sheet:*
    - Session 1, 4 December: sign-in, new registration and paid activation. The Stripe checkout-completion delivery is at 15:32.
    - Session 2, 5 December: the dedicated Member invitation was sent at 10:58 and accepted at 11:01; the Store admin invitation was sent at 11:05 and accepted at 11:07. Each named the pharmacy, role and inviter.
    - The paid add of Pharmacy 02 went through at 11:15 and kept its details.
    - A removal was scheduled and then undone.
    - The Stripe webhook deliveries answered HTTP 200.
  - *Verified, from the Director's decisions of 4 December in Amendment 01:*
    - The DEV migration risk is accepted, including that no restore is proven.
    - OwedBook gets its own mail key.
    - The default sender is used, subject to its domain being verified in the same mail account.
    - Alpha is kept quiet from the start of the migration until the smoke checks pass, and the customer tester is told first.
    - Both `main` branches are fast-forwarded to the certified SHAs.
  - *Unverified:*
    - Deployment times and order.
    - Cloud Run revision names, build IDs, artifact IDs and image digests.
    - The commands run and their output.
    - The revisions running before the deploy (the rollback targets).
    - The name of OwedBook's mail-key secret and its access grant.
    - The settings command used, and which settings were set.
    - Verification of the sender domain.
    - The results of the after-deploy smoke checks.
    - Whether alpha was kept quiet and the tester told.
    - The `main` fast-forwards (see below).
- **Invitation settings step:**
  - The committed deploy file does not carry the dedicated invitation settings. `cloudbuild.yaml:101` mounts only `SUPABASE_SECRET_KEY`. `cloudbuild.yaml:102` sets neither `INVITATION_TRANSPORT` nor the mail key, and neither does `stark-deploy.yaml`.
  - The dedicated invitation email is therefore a separate settings step on `cyph-v1-owedbook-alpha` after the deploy: OwedBook's mail key as `RESEND_API_KEY`, and `INVITATION_TRANSPORT=dedicated`. The build information is then read for `"invitationTransport":"dedicated"`.
  - The prepared form of the step is in deployment bundle §3.3 (a). How it was actually run is unverified. Its result on the current alpha revision is verified by the build-information read and by the dedicated invitations of 5 December.
- **Standing warning:**
  - A plain OwedBook deploy (`./deploy.sh`) clears the invitation settings until the deploy file carries them. The deploy's `--set-env-vars` and `--set-secrets` (`cloudbuild.yaml:101-102`) replace the service's whole lists, and invitations quietly fall back to the generic sign-in email.
  - Repeat the settings step after every OwedBook deploy, and read the build information.
  - A traffic rollback to an older revision also restores that revision's settings.
  - The permanent fix is a deploy-file change. That is outside this certified candidate and needs its own release and QA.
- **Open at closeout:**
  - GD-1: Login offers no Subscribe.
  - GD-2 / R-1: request log. Accepted for alpha with test data only, and it holds before any real customer data.
  - GD-3 / T1-F-04: unpaid add.
  - GD-4: Billing notice while a removal is pending.
  - GD-6: the customer tester's pharmacy details. This is the Director's decision.
  - Period-end removal and re-add: not run, by plan.
  - Gate Q follow-ups: T1-F-03, W-D1, R-2, L-1, N-1, P-1, P-3.
- **Closeout commit (Director):**
  - Records only, on `qa/customer-feedback-01` in each repository.
  - It takes the DEV receipt folder (OwedBook), the Gate D sheet, these records, the 4 and 5 December session and response files, and the QA Executor's records.
  - *Two instructions differ, and this record does not resolve them:* Amendment 01 fast-forwards both `main` branches to the certified SHAs. Verdict revision 2 §6 item 6 sends OwedBook to `main` by pull request and Account & Billing by fast-forward, after the closeout commit.
  - The Engineer staged and committed nothing.
