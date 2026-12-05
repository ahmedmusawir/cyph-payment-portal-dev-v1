# CUSTOMER_FEEDBACK_RWO_01 — engineering closeout return

**From:** Claudy (Engineer) · **To:** the Director, the QA Lead · **5 December 2026, Asia/Dhaka**
**Gate D:** PASS WITH FOLLOW-UP (QA Lead verdict, revision 2). **Work:** local and records only, approved by the Director.

## 1. DEV apply receipts — 0072 to 0074

**Folder:** OwedBook `agent_docs/ACTIONS/APBM-007B-CYBER-PHARMA/EVIDENCE/apply/dev-apply-0072-0074/`. It is untracked and was not modified by me. The QA Lead accepted these findings as the confirmation required for closeout.

| Receipt (actual filename) | SHA-256 | What it shows |
|---|---|---|
| `forward-apply-1796372108215.json` | `a8cbea408a5d67fa0ce1beb3a0cf2c3ed4ca9ceae8ef6958a359d2841c502b35` | Status **PASS**. Committed `0072_customer_feedback_audit_requester.sql`, `0073_customer_feedback_store_details.sql`, `0074_customer_feedback_profile_name.sql`; last committed 0074. Started 14:14:56, finished 14:15:08 on 4 December (08:14:56Z–08:15:08Z) |
| `guard-post.json` | `99613fddc18b7b12e3b919fb9b1d1ef72f8d01d808d44bf590225a6eb0feaa5e` | **Ledger 74**, an unchanged ordered prefix, last 0074. **All 12 `preservation_equal` comparisons true.** No table without row security; no new table open to anonymous or signed-in roles; no security-definer function without a pinned search path. `test_context_enable_on_dev` refused 42501. One deployment identity. 17 identities for 17 pharmacies |
| `catalog-after.json` (byte-identical to `catalog.json`) | `72114fe29ecd727176be56e11c2d2e9a46bf0dfb0a7c19d1ff62b426e9c0b459` | **108 functions**, 34 tables, 14 policies, ledger 74. Read-only snapshot |
| `catalog-before.json` | `1d0c4d43db9aa979ec97ee4ddb502baea2f9f1a5cab6455f09921f9ac9e6b269` | 103 functions, ledger 71. Fingerprint `849b7699…f69e`, equal to DEV's recorded post-0071 state. Against the after-picture: 5 functions added (`profile_set_own_name`, `profiles_guard_write`, `store_details_refusal`, `store_profile_support_correct`, `store_quote_set_details`), none removed. Columns, constraints and triggers also differ, as 0073 and 0074 describe |
| `compat-rolled-back.json` | `23089a9407d8efd69715792b891e6bac8cf01759bb9b62f8f8c7ae9dc2d48245` | No scope differences; members 21 = expected 21. Every `owedbook_rows`, `owedbook_summary` and `owner_billing_overview` tally is `ok`. Rolled back |
| `guard-preflight.json` | `1043ecd752dcc23c4e2f54e1f3091127ce4c187d42bea48ad6019ee6134d7e46` | Ledger 71, inventory equal to the manifest (74), read-only on, from `qa/customer-feedback-01` at `2c1ee17…` |
| `migration-inventory.json` | `310767f1a3f67d1d2abafa2dc33a59a03cc34116483013bbdca0173d1f59d873` | Equal to the bundle's expected 74-entry manifest. The 0072–0074 hashes equal the committed files |
| `catalog.json` | `72114fe29ecd727176be56e11c2d2e9a46bf0dfb0a7c19d1ff62b426e9c0b459` | The runner's working snapshot. Same bytes as `catalog-after.json` |

**The four required facts:** three migrations committed (0072, 0073, 0074) · final ledger 74 · 108 functions · every preservation comparison equal.

**Stops and mismatches:** none. No stop condition S-1 to S-9 of the bundle is met.
- One flag looks like a stop and is not: `guard-preflight.json` has `ready: false` and `ledger_0001_0060_unchanged: false`, and `guard-post.json` has `ledger_69_equals_manifest: false`.
- The bundle documents all three as by design: the guard hard-codes 69 files and branch `apbm-007b` (§1.6 2b and 4b).
- I checked that they were equally false at the 0070 and 0071 applies.

**Missing or incomplete:** the console output was not kept: the three `Committed` lines and the `dev-verify --expect` and `--manifest` lines. The 0071 folder kept `*.stdout.txt` files; this folder has none. Their results are carried by the receipts above, so the four facts do not depend on them.

**Secret scan (local, folder only):** clean. I searched for database connection strings with passwords, JWTs, Stripe, Resend and Supabase keys, private keys, cloud keys, GitHub tokens, and `password`/`secret`/`token`/`api_key` assignments. I also searched for mixed-case long strings. The only hits are 454 Postgres grant entries (ACL text such as `service_role=X/postgres`) in the three catalogue files. That is a role name, not a key. The project reference in the receipts is a public identifier, as in the committed deploy files.

## 2. Gate D sheet installed

| Copy | SHA-256 |
|---|---|
| `~/Downloads/CUSTOMER_FEEDBACK_RWO_01_GATE_D_SHEET.md` (source, 10844 bytes) | `d2688dfb2e58a5d956b1ef02c48579cc4500c0abff6769147e914723179c05ad` |
| OwedBook `agent_docs/ACTIONS/CUSTOMER_FEEDBACK_RWO_01/CUSTOMER_FEEDBACK_RWO_01_GATE_D_SHEET.md` | `d2688dfb2e58a5d956b1ef02c48579cc4500c0abff6769147e914723179c05ad` |
| Account & Billing, same path | `d2688dfb2e58a5d956b1ef02c48579cc4500c0abff6769147e914723179c05ad` |

All three match, and `cmp` reports them identical. Neither destination existed before, so there was no overwrite conflict.

## 3. Deployment record (in each repository's `JOURNAL.md`)

**Verified:**
- **The QA Lead's build-information reads of 5 December:** OwedBook `2c1ee17bacd5b8adb130997b50bf54288190acae` with invitation transport `dedicated`; Account & Billing `fabfaea11d73a418d010aa19c555dca3fd7677c4`.
- **The Director's Gate D observations, as given in the sheet.**
- **The Director's decisions of 4 December, from Amendment 01:**
  - the DEV migration risk is accepted, with no restore proven;
  - OwedBook gets its own mail key;
  - the default sender is used, subject to its domain being verified;
  - alpha is kept quiet until the smoke checks pass, and the tester is told first;
  - both `main` branches are fast-forwarded to the certified SHAs.

**Unverified:**
- deployment times and order;
- Cloud Run revision names, build IDs, artifact IDs and image digests;
- the commands run and their output;
- the revisions running before the deploy;
- the mail-key secret's name and access grant;
- the settings command used, and which settings were set;
- verification of the sender domain;
- smoke check results;
- whether alpha was kept quiet and the tester told;
- the `main` fast-forwards.

**Invitation settings step:**
- The committed `cloudbuild.yaml` carries neither `INVITATION_TRANSPORT` nor a mail key. Line 101 mounts only `SUPABASE_SECRET_KEY`, and line 102 sets neither. `stark-deploy.yaml` and `deploy.sh` have no such names either.
- So after a deploy, OwedBook needs a separate step: its mail key as `RESEND_API_KEY`, `INVITATION_TRANSPORT=dedicated`, then a build-information read.
- The prepared form is bundle §3.3 (a). How it was run is unverified. The result is verified by the build-information read and by the dedicated invitations of 5 December.

**Standing warning:** a plain OwedBook deploy clears those settings until the deploy file carries them.
- `--set-env-vars` and `--set-secrets` (`cloudbuild.yaml:101-102`) replace the service's whole lists, and invitations fall back to the generic email.
- Repeat the settings step after every OwedBook deploy and read the build information.
- A traffic rollback restores the older revision's settings.

**For the Director (not resolved in the records):** Amendment 01 fast-forwards both `main` branches to the certified SHAs. Verdict revision 2 §6 item 6 sends OwedBook to `main` by pull request and Account & Billing by fast-forward, after the closeout commit.

## 4. Paths added or changed

Both repositories carry identical content in every path below except `RECOVERY.md` and `CHANGELOG.md`, whose surrounding history differs.

### OwedBook — `/home/moose/NEXTJS/CYBER_PHARMA/cyph-v1-dev`

| Path | Change | SHA-256 |
|---|---|---|
| `agent_docs/ACTIONS/CUSTOMER_FEEDBACK_RWO_01/CUSTOMER_FEEDBACK_RWO_01_GATE_D_SHEET.md` | new (byte copy) | `d2688dfb2e58a5d956b1ef02c48579cc4500c0abff6769147e914723179c05ad` |
| `agent_docs/ACTIONS/CUSTOMER_FEEDBACK_RWO_01/JOURNAL.md` | closeout entry appended | `dfc4a7ffbda7280080cb2243bab213318662b62846863b7b41ed0cdea26c056e` |
| `agent_docs/ACTIONS/CUSTOMER_FEEDBACK_RWO_01/README.md` | Gate D sheet row; status paragraph replaces "Deployment is on hold" | `8ff35271e4b45bc6c1bba717c888daca352e0f5e3a0838cb0b47d10e1dd64813` |
| `RECOVERY.md` | new top block (16 lines inserted, 0 removed) | `1a0427e417e6f77b7004fdb746b5df4d1fc2cf6cd85e8a039202dcda5d95a782` |
| `CHANGELOG.md` | new top entry (6 lines inserted, 0 removed) | `aba0bec798e3c391b0a0278cff1b95553efcb479a40514016183bf5c6f640736` |
| `agent_docs/SESSIONS/session_2026-12-05.md` | new | `0634ef7dc492509002b686972705febc17542372ab1ea31d49dd7167eef69fbf` |
| `agent_docs/RESPONSES/response_2026-12-05_130500_cf-rwo01-closeout-plan.md` | new | `dec8acc8074b73cb3d7e1776113888d6899ec4e6448424b263cd556165ba862e` |
| `agent_docs/RESPONSES/response_2026-12-05_140354_cf-rwo01-closeout.md` | new; byte-identical to this return | the same as this return (a file cannot carry its own hash; reported in chat) |

### Account & Billing — `/home/moose/NEXTJS/CYBER_PHARMA/cyph-payment-portal-dev-v1`

| Path | Change | SHA-256 |
|---|---|---|
| `agent_docs/ACTIONS/CUSTOMER_FEEDBACK_RWO_01/CUSTOMER_FEEDBACK_RWO_01_GATE_D_SHEET.md` | new (byte copy) | `d2688dfb2e58a5d956b1ef02c48579cc4500c0abff6769147e914723179c05ad` |
| `agent_docs/ACTIONS/CUSTOMER_FEEDBACK_RWO_01/JOURNAL.md` | closeout entry appended | `dfc4a7ffbda7280080cb2243bab213318662b62846863b7b41ed0cdea26c056e` |
| `agent_docs/ACTIONS/CUSTOMER_FEEDBACK_RWO_01/README.md` | as in OwedBook | `8ff35271e4b45bc6c1bba717c888daca352e0f5e3a0838cb0b47d10e1dd64813` |
| `RECOVERY.md` | new top block (16 lines inserted, 0 removed) | `5988f4421a942c5a5da39db103c1b1d0a8e7ad2bd5696c2cb0559fccc54a078f` |
| `CHANGELOG.md` | new top entry (6 lines inserted, 0 removed) | `adf58ca5aefe57fab2f8a8615e7dd6d84a72cf1077aa8c50450bbce836943e7a` |
| `agent_docs/SESSIONS/session_2026-12-05.md` | new | `0634ef7dc492509002b686972705febc17542372ab1ea31d49dd7167eef69fbf` |
| `agent_docs/RESPONSES/response_2026-12-05_130500_cf-rwo01-closeout-plan.md` | new | `dec8acc8074b73cb3d7e1776113888d6899ec4e6448424b263cd556165ba862e` |
| `agent_docs/RESPONSES/response_2026-12-05_140354_cf-rwo01-closeout.md` | new; byte-identical to this return | the same as this return |

### Outside the repositories
- `~/Downloads/CUSTOMER_FEEDBACK_RWO_01_CLOSEOUT_ENGINEER.md`: this return.

## 5. Final HEAD and `git status --short`

**OwedBook:** HEAD `2c1ee17bacd5b8adb130997b50bf54288190acae` on `qa/customer-feedback-01` (unchanged).
```text
 M CHANGELOG.md
 M RECOVERY.md
 M agent_docs/ACTIONS/CUSTOMER_FEEDBACK_RWO_01/JOURNAL.md
 M agent_docs/ACTIONS/CUSTOMER_FEEDBACK_RWO_01/README.md
?? agent_docs/ACTIONS/APBM-007B-CYBER-PHARMA/EVIDENCE/apply/dev-apply-0072-0074/
?? agent_docs/ACTIONS/CUSTOMER_FEEDBACK_RWO_01/CUSTOMER_FEEDBACK_RWO_01_GATE_D_SHEET.md
?? agent_docs/RESPONSES/response_2026-12-04_124000_cf-rwo01-deploy-bundle.md
?? agent_docs/RESPONSES/response_2026-12-05_130500_cf-rwo01-closeout-plan.md
?? agent_docs/RESPONSES/response_2026-12-05_140354_cf-rwo01-closeout.md
?? agent_docs/SESSIONS/session_2026-12-04.md
?? agent_docs/SESSIONS/session_2026-12-05.md
```

**Account & Billing:** HEAD `fabfaea11d73a418d010aa19c555dca3fd7677c4` on `qa/customer-feedback-01` (unchanged).
```text
 M CHANGELOG.md
 M RECOVERY.md
 M agent_docs/ACTIONS/CUSTOMER_FEEDBACK_RWO_01/JOURNAL.md
 M agent_docs/ACTIONS/CUSTOMER_FEEDBACK_RWO_01/README.md
?? agent_docs/ACTIONS/ABM007_FINAL/QAM/HANDOFFS/ABM007_FINAL_CLEANUP_REVIEW_01.zip
?? agent_docs/ACTIONS/ABM007_FINAL/QAM/HANDOFFS/ABM007_FINAL_DIRECTOR_WALKTHROUGH_READY_03.zip
?? agent_docs/ACTIONS/ABM007_FINAL/QAM/HANDOFFS/ABM007_FINAL_Q1_AMENDED_REVIEW_03.zip
?? agent_docs/ACTIONS/ABM007_FINAL/QAM/HANDOFFS/ABM007_FINAL_Q1_REVIEW_01.zip
?? agent_docs/ACTIONS/ABM007_FINAL/QAM/HANDOFFS/ABM007_FINAL_Q1_REVIEW_02.zip
?? agent_docs/ACTIONS/ABM007_FINAL/QAM/HANDOFFS/ABM007_FINAL_Q2_PROGRESS_01.zip
?? agent_docs/ACTIONS/ABM007_FINAL/QAM/HANDOFFS/ABM007_FINAL_Q2_PROGRESS_02.zip
?? agent_docs/ACTIONS/ABM007_FINAL/QAM/HANDOFFS/ABM007_FINAL_Q2_REVIEW_01.zip
?? agent_docs/ACTIONS/ABM007_FINAL/QAM/HANDOFFS/ABM007_FINAL_Q4_PROGRESS_01.zip
?? agent_docs/ACTIONS/ABM007_FINAL/QAM/HANDOFFS/ABM007_FINAL_Q4_REVIEW_01.zip
?? agent_docs/ACTIONS/ABM007_FINAL/QAM/HANDOFFS/ABM007_FINAL_Q4_REVIEW_02.zip
?? agent_docs/ACTIONS/CUSTOMER_FEEDBACK_RWO_01/CUSTOMER_FEEDBACK_RWO_01_GATE_D_SHEET.md
?? agent_docs/ACTIONS/CUSTOMER_FEEDBACK_RWO_01/QAM/
?? agent_docs/RESPONSES/response_2026-12-04_124000_cf-rwo01-deploy-bundle.md
?? agent_docs/RESPONSES/response_2026-12-05_130500_cf-rwo01-closeout-plan.md
?? agent_docs/RESPONSES/response_2026-12-05_140354_cf-rwo01-closeout.md
?? agent_docs/SESSIONS/session_2026-12-04.md
?? agent_docs/SESSIONS/session_2026-12-05.md
```

**Already there before this session (not mine):**
- OwedBook: the receipt folder `dev-apply-0072-0074/`, `response_2026-12-04_124000_cf-rwo01-deploy-bundle.md` and `session_2026-12-04.md`.
- Account & Billing: the 11 ABM007_FINAL ZIPs, `CUSTOMER_FEEDBACK_RWO_01/QAM/`, and the same 12-04 response and session files.

**Mine:** every `M` line and the 12-05 and Gate D sheet `??` lines. The four `M` files were clean against HEAD before my edits.

**Records only:** confirmed. Every changed or added path is under `agent_docs/` or is `RECOVERY.md` or `CHANGELOG.md`. No product file, deploy file, migration, test or configuration changed.
- `git diff --cached` is empty in both repositories; nothing is staged, and I ran no Git mutation.
- No tests or migrations were run, and nothing contacted DEV, alpha or any cloud service.
- Both QAM folders, the 11 ZIPs and the receipt folder are untouched (the receipt hashes are unchanged from the start of the session).
- The verdict and Amendment 01 in Downloads were read only; the QA Executor installs them.

## 6. Next

1. The QA Executor installs the verdict, the Gate Q certificate and Amendment 01 in `QAM/`.
2. The Director makes the closeout commit, records only, on `qa/customer-feedback-01` in each repository. It includes the paths above, the receipt folder and the QA records.
3. The Director settles the `main` route (section 3).

Follow-ups open: GD-1 to GD-4, GD-6 and the Gate Q follow-ups. GD-2 holds before any real customer data.
