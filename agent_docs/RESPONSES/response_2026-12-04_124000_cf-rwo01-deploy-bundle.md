# CUSTOMER_FEEDBACK_RWO_01 — deployment bundle (DEV migrations 0072–0074 and both alpha apps)

**Prepared:** 4 December 2026, 12:40 Asia/Dhaka (06:40 UTC), by the Engineer (Claudy). **For:** the QA Lead and the Director.

**Status: PREPARATION ONLY. Nothing in this bundle has been run.**
- Nothing was run against DEV, alpha or any cloud service. No setting was inspected and no email was sent.
- No Git mutation was made and no product file was edited.
- Deployment follows Gate Q certification. Every command below is the Director's to run, or to delegate explicitly.

**Candidate,** both on `qa/customer-feedback-01` and confirmed as the checkout heads while preparing this:

| App | Commit |
|---|---|
| OwedBook | `2c1ee17bacd5b8adb130997b50bf54288190acae` |
| Account & Billing | `fabfaea11d73a418d010aa19c555dca3fd7677c4` |

**Director ruling it serves:** payment journeys are carried to Gate D on alpha.

**Settings:** names only, never values, throughout. The DEV project reference, service names and the region appear as they already do in the committed deployment files and in the recorded apply precedent. None of them is a secret.

---

## 0. The five things to know first

1. **Order: migrations first, then the apps.** The Account & Billing candidate refuses to add a pharmacy on a database without 0073. This is deliberate (fail closed, ruling RB-2). The apps on alpha today keep working on a database at 0074 (section 2).
2. **The Coach's complaint will NOT be fixed by deploying alone.** The dedicated invitation email needs two settings on the OwedBook alpha service, plus a mail key held in Secret Manager. The committed `cloudbuild.yaml` sets neither of them, so a plain `./deploy.sh` keeps sending the generic sign-in email (sections 3 and 7).
3. **A redeploy erases settings added by hand.** OwedBook's deploy step uses `--set-env-vars` and `--set-secrets`, which replace the service's whole list. Settings added after the deploy must be added again after every later `./deploy.sh`, until `cloudbuild.yaml` carries them. Changing that file is its own release (section 3.3).
4. **What cannot be undone:** a committed migration and the data written under it, and any email that has been sent. There are no down migrations, and DEV is never reset. Restore is NOT PROVEN, as at every earlier DEV apply (section 6).
5. **Alpha's current revision and live settings are unverified.** Every statement about them below is marked **requires Director verification**.

---

## 1. DEV migration apply, 0072 to 0074

**Precedent followed:**
- OwedBook `agent_docs/ACTIONS/APBM-007A-CYBER-PHARMA/EVIDENCE/apply/dev-0053-0060/APPLY_BUNDLE.md` (sections 5 and 6).
- Its latest application: Account & Billing `agent_docs/ACTIONS/APBM-007B-CYBER-PHARMA/MANUAL_QA/2026-11-19/DEV_APPLY_0071_PREPARED.md`, the 0071 apply of 20 November 2026.
  - Result recorded in OwedBook `agent_docs/RESPONSES/response_2026-11-20_093957_dev-0071-apply-result.md`.
  - Evidence in OwedBook `agent_docs/ACTIONS/APBM-007B-CYBER-PHARMA/EVIDENCE/apply/dev-apply-0071/`.

**Target:** shared DEV, project `yrsuwikjnbmvpznrgydb`. Alpha's two apps use this project (`deploy.sh:18` in both repositories; `stark-deploy.yaml` public_vars).

Forward only. No replay of 0001–0071, no reset.

### 1.1 What is applied

All three are in OwedBook `supabase/migrations/`. Fingerprints were computed from the commit's files today.

| Order | File | SHA-256 | What it changes |
|---|---|---|---|
| 1 | `0072_customer_feedback_audit_requester.sql` | `7023c5c11fe0dc330dadb65fc48e3a4566840c1c9b51fa43f89f6d14a9c2f521` | Replaces `audit_detail` and `admin_audit` from 0071, with the same signatures and grants. Read side only: no table, column, trigger, policy or stored row changes. Ends with catalogue assertions |
| 2 | `0073_customer_feedback_store_details.sql` | `d418532b702375211206ec5eb41ffc56434d95e7465a462a3b44fc4eff4e6b6d` | Adds six nullable columns to `store_quotes` (existing rows stay null). Replaces `operator_actions`' action check constraint. Adds `store_details_refusal`, `store_quote_set_details` and `store_profile_support_correct`, all server-only. Replaces `store_add_activate` with the 0070 body plus details. Ends with assertions |
| 3 | `0074_customer_feedback_profile_name.sql` | `650f6c47b70f749b2f11a33be8455f65a4a437c52cbbddf63a8f0c08c8c1f40b` | Adds `profile_set_own_name` and the trigger `profiles_guard_write` on `public.profiles`. No stored row is changed by applying it. Ends with assertions |

Each file runs in its own transaction (`scripts/apply-forward.mjs`). A failure rolls back that file alone and leaves DEV at the last fully applied file.

**Rehearsal so far:**
- Local disposable databases only: 93 of 93 database-level checks.
- A fresh local build through 0074 (the walk stack, today) gives 34 tables, 14 policies and 108 functions.
- No SCRATCH apply of 0072–0074 is in the engineering records. If the QA Executor's Track 2 recorded a SCRATCH catalogue at 0074, it becomes the comparison reference in step 4f. Otherwise step 4f compares the counts only.

### 1.2 Pinned inputs: check before anything runs

**Expected 74-entry manifest:**
- `migration-inventory.json`, written by step 1, should have SHA-256 `310767f1a3f67d1d2abafa2dc33a59a03cc34116483013bbdca0173d1f59d873`.
- I computed it from the commit's files, in the runner's exact format, without reading any settings file.
- Its entries 1–71 and the bootstrap fingerprint are byte-equal to the 0071 manifest `EVIDENCE/apply/manual-qa-0071-scratch/manifest-0071.json`. So 0001–0071 have not changed since DEV was taken to 71.

**Tooling** is byte-identical to what the 0071 apply recorded:

| File | SHA-256 |
|---|---|
| `scripts/apply-forward.mjs` | `f2a0f454e52e01d69eb1db6d29ac731900aef0fffd878d477f2331c9ec92759e` |
| `scripts/dev-verify.mjs` | `a39f1709737a6620132d1573f144d6b5b24e13bd993453cf9b4a137e0c51ecf9` |
| `scripts/apbm007b/dev-apply-guard.mjs` | `d92ce1d2cfb6c6373bbb89e9d9c6475ac3861fbe71db951b72491921d7904419` |
| `scripts/apbm007b/dev-compat-check.mjs` | `1293381bea3c1a1c4c2cfa0559c1548e8c4c467ce7e4cf2ab2f5975d69982ec8` |
| `scripts/rls-harness/lib/env.mjs` | `c9bded7092b37f6baa554f3602eacbd76ffb3c18bcee42d402f5d0b0b902fb8c` |
| `scripts/db-bootstrap-baseline.sql` | `52324e91e877079ef26861d6fb7b74df394a4baf1901dc45a37f312d608fd144` |

**DEV's expected state now** is the post-0071 catalogue:
- `849b76997df4252ad1bc19b63a4948df8fd978dee1ca64b9a56cce728042f69e` (34 tables, 14 policies, 103 functions; ledger 71).
- Source: `EVIDENCE/apply/dev-apply-0071/catalog-after.json`.
- Nothing in the records shows a later DEV schema change. Data has certainly changed since then through alpha use; the catalogue check covers schema only.

### 1.3 Evidence folder

Use OwedBook `agent_docs/ACTIONS/APBM-007B-CYBER-PHARMA/EVIDENCE/apply/dev-apply-0072-0074/`. The scripts create it.

**Why there and not in the work-order folder:**
- `scripts/rls-harness/lib/env.mjs:41` accepts evidence only under the APBM-003, APBM-007A and APBM-007B lanes.
- A `CUSTOMER_FEEDBACK_RWO_01` folder would be refused, and changing that list is a code change.
- The folder sits under `agent_docs/`, which `.gcloudignore` keeps out of every deploy upload. It does not make `deploy.sh`'s dirty-source check fail.
- The Director commits it with the records.

### 1.4 Settings each step reads (names only)

Every step loads `scripts/rls-harness/lib/env.mjs` `loadEnv()`.

| Where | Names | Used by |
|---|---|---|
| OwedBook `.env.local` (never opened by Engineering) | `APBM_DEV_DB_URL`, `APBM_DEV_SUPABASE_URL`, `APBM_DEV_PUBLISHABLE_KEY`, `APBM_DEV_SECRET_KEY` (the prefix plus `DB_URL`, `SUPABASE_URL`, `PUBLISHABLE_KEY`, `SECRET_KEY`). Also `NEXT_PUBLIC_SUPABASE_URL`, read only to identify the shared DEV project | every step |
| Process environment | `RLS_HARNESS_PREFIX`, `APBM_TARGET`, `APBM_PROJECT_REF`, `APBM_EVIDENCE_DIR` | every step |
| Process environment, apply only | `APBM_DIRECTOR_APPLY`. The runner refuses any DEV write without it (`apply-forward.mjs:20`) | step 3 only |

`loadEnv` refuses the run, before any connection, if any of these does not point at DEV:
- the prefix;
- the target;
- the reference;
- the API address;
- the database address.

The four prefixed names may be supplied in the process instead of the file, but only all four together (`env.mjs:58-60`).

### 1.5 The exact commands, in order

```bash
cd /home/moose/NEXTJS/CYBER_PHARMA/cyph-v1-dev
git rev-parse HEAD                                   # must print 2c1ee17bacd5b8adb130997b50bf54288190acae
git status --porcelain -- supabase/migrations scripts   # must print nothing
sha256sum supabase/migrations/007[234]_*.sql          # the three values in 1.1
sha256sum scripts/apply-forward.mjs scripts/dev-verify.mjs scripts/apbm007b/dev-apply-guard.mjs \
          scripts/apbm007b/dev-compat-check.mjs scripts/rls-harness/lib/env.mjs scripts/db-bootstrap-baseline.sql   # values in 1.2

export RLS_HARNESS_PREFIX=APBM_DEV_ APBM_TARGET=dev APBM_PROJECT_REF=yrsuwikjnbmvpznrgydb
export APBM_EVIDENCE_DIR=$PWD/agent_docs/ACTIONS/APBM-007B-CYBER-PHARMA/EVIDENCE/apply/dev-apply-0072-0074
R71=$PWD/agent_docs/ACTIONS/APBM-007B-CYBER-PHARMA/EVIDENCE/apply/dev-apply-0071
M71=$PWD/agent_docs/ACTIONS/APBM-007B-CYBER-PHARMA/EVIDENCE/apply/manual-qa-0071-scratch/manifest-0071.json
MAN=$APBM_EVIDENCE_DIR/migration-inventory.json

# STEP 1 — INVENTORY (no database connection; writes migration-inventory.json)
node scripts/apply-forward.mjs inventory
sha256sum "$MAN"                                     # must print 310767f1…d873

# STEP 2 — BEFORE-PICTURE (read-only transactions)
node scripts/dev-verify.mjs --expect "$R71/catalog-after.json" --manifest "$M71"
cp "$APBM_EVIDENCE_DIR/catalog.json" "$APBM_EVIDENCE_DIR/catalog-before.json"
node scripts/apbm007b/dev-apply-guard.mjs preflight --manifest "$MAN"

# STEP 3 — APPLY THROUGH 0074: THE ONLY DEV WRITE (three transactions, one per file)
APBM_DIRECTOR_APPLY=yrsuwikjnbmvpznrgydb node scripts/apply-forward.mjs apply --manifest "$MAN" --before "$APBM_EVIDENCE_DIR/catalog-before.json"
unset APBM_DIRECTOR_APPLY

# STEP 4 — AFTER-PICTURE (read-only, plus one probe and one compatibility run that are always rolled back)
node scripts/dev-verify.mjs --manifest "$MAN"
cp "$APBM_EVIDENCE_DIR/catalog.json" "$APBM_EVIDENCE_DIR/catalog-after.json"
node scripts/apbm007b/dev-apply-guard.mjs post --manifest "$MAN" --before "$APBM_EVIDENCE_DIR/guard-preflight.json"
node scripts/apbm007b/dev-compat-check.mjs --mode rolled-back
```

**Before step 3:** hold a quiet window, with no one testing on alpha.
- 0073 alters `store_quotes` and `operator_actions`, and the runner waits at most 5 seconds for a lock (`apply-forward.mjs:22`).
- Activity during the window also changes the data counts the guard compares (stop condition S-8).
- Stop any local Account & Billing or Stripe listener pointed at DEV ("one consumer", Account & Billing `DEPLOYMENT_CHECKLIST.md` step A3.4).

### 1.6 Expected output of each step

| Step | Expected |
|---|---|
| 0 Checks | HEAD as stated; no changed file under `supabase/migrations` or `scripts`; every hash as in 1.1 and 1.2 |
| 1 Inventory | `Verified contiguous inventory: 74 files`; manifest hash `310767f1…d873` |
| 2a `dev-verify --expect` | One JSON line: `readOnly` `on`, `catalogSHA256` `849b7699…f69e`, `tables` 34, `policies` 14, `functions` 103. Exit 0. Ledger 71, equal to the 71-entry manifest |
| 2b Guard preflight | `guard-preflight.json`: `inventory_equals_manifest` true, `inventory_count` 74, `transaction_read_only` `on`, `ledger_count` 71, `ledger_is_unchanged_prefix` true, `ledger_last` `0071_007b_owner_settings_audit.sql`, a `preservation` block. **By design** `ready` is false and `ledger_0001_0060_unchanged` is false: the guard hard-codes 69 files and branch `apbm-007b`. Both were also false at the 0070 and 0071 applies. They are not failures |
| 3 Apply | Exactly three lines: `Committed 0072_customer_feedback_audit_requester.sql`, `Committed 0073_customer_feedback_store_details.sql`, `Committed 0074_customer_feedback_profile_name.sql`. Exit 0. Receipt `forward-apply-<time>.json`: `status` PASS, those three in `committed`, `lastCommitted` 0074 |
| 4a `dev-verify --manifest` | `tables` 34, `policies` 14, **`functions` 108** (103 + `store_details_refusal`, `store_quote_set_details`, `store_profile_support_correct`, `profile_set_own_name`, `profiles_guard_write`). Ledger 74, equal to the manifest. Exit 0 |
| 4b Guard post | `ledger_count` 74, unchanged prefix, `ledger_last` 0074. `deployment_identity` `["yrsuwikjnbmvpznrgydb"]`. `test_project_ref_constant` true. `enabled_test_contexts` 0. `billing_now_is_real_time` true. `tables_without_rls` []. `new_tables_with_anon_or_authenticated_privilege` []. `security_definer_without_pinned_search_path` []. `businesses_without_identity` 0. **Every `preservation_equal` true.** `test_context_enable_on_dev` `refused 42501`. `ledger_69_equals_manifest` false is by design |
| 4c Compatibility | `compat-rolled-back.json`: `scope_diffs` [] and `members` = `scope_equal_expected`. Every `owedbook_rows`, `owedbook_summary` and `owner_billing_overview` tally is `ok` only, with no error code. The counts will be higher than the 20 November receipt (13 / 17 / 17 / 8) because of alpha use since then; that is expected |
| 4d After against before | `catalog-after.json` differs from `catalog-before.json` only in: the two replaced functions of 0072; the six `store_quotes` columns, the `operator_actions` check, three new functions and the replaced `store_add_activate` of 0073; the function and the `profiles` trigger of 0074 |
| 4e Sign-up trigger | `handle_new_user` on `auth.users` is not touched by these files. 0074's trigger is on `public.profiles`, not `auth.users` |
| 4f Against reference | With a recorded SCRATCH catalogue at 0074: no differing section except `defaultACLs`, as at 0071. Without one: counts 34 / 14 / 108, as in the local rehearsal |

### 1.7 Stop conditions

On any of these, stop and send the receipt name to Engineering. Never retry automatically, never edit the ledger, never reset DEV, and never regenerate a baseline to make a check pass.

| # | Condition | Meaning |
|---|---|---|
| S-1 | HEAD, a migration hash, a tooling hash or the manifest hash differs | The source is not the certified candidate |
| S-2 | Step 2a fails with `catalog fingerprint mismatch` or `ordered migration ledger mismatch` | DEV's schema or ledger changed since 20 November. Nothing has been written |
| S-3 | `loadEnv` stops with `FAIL-CLOSED: …` | The settings do not identify DEV, or the evidence folder is outside the allowed lanes |
| S-4 | Preflight: inventory not equal to the manifest, read-only not `on`, ledger not 71, or not an unchanged prefix | Wrong source or drifted DEV |
| S-5 | The runner refuses before running a file: `pre-apply catalog mismatch; no migration executed`, `another APBM migration runner holds the lock`, `ledger is not an unchanged ordered prefix`, `migration inventory/hash mismatch` | Nothing was executed |
| S-6 | The runner prints `Forward runner stopped: …` after one or two `Committed` lines. Receipt `status` STOP_PARTIAL_FAILURE, with `failedMigration` named | The named file rolled back alone; earlier files stay committed. A lock timeout (`55P03`) on 0073 means alpha traffic held a lock. Recovery is a forward resume of the same command after the cause is understood |
| S-7 | Step 4a: ledger not 74, or functions not 108 | Unexpected result |
| S-8 | Step 4b: a `preservation_equal` false | Check read-only, table by table, whether only rows created after the preflight time explain it. That was done at 0071 (its step 2a): alpha use is expected, a deleted pre-existing row is not. None of the three files writes rows |
| S-9 | Step 4b: `test_context_enable_on_dev` is not `refused 42501`, or a table lacks row security | Stops all dependent work |
| S-10 | Step 4c: any `scope_diffs`, or any error code in a tally | Existing members or owners read differently after the apply |

### 1.8 What cannot be undone

- **Each committed file stays committed:** its ledger row and its schema changes. The runner has no rollback command, and DEV is never reset or replayed.
- **The six `store_quotes` columns** can only be removed by a new, reviewed forward migration. Any details customers type into them after release would be lost by that.
- **Names people save** through 0074 stay as data.
- **Audit rows** written while the new functions are live stay. The audit log is append-only.
- **The previous function bodies** (from 0070 and 0071) can be re-created by a reviewed forward migration. That is a new change with its own review, rehearsal and release, not an undo.
- **Restore is NOT PROVEN.** No full database dump exists, and none has been rehearsed. This was accepted at earlier DEV applies (0060 bundle, section 4), but it needs the Director's acceptance again for this apply.

---

## 2. Order

**Required order:**
1. DEV migrations 0072 → 0073 → 0074 (section 1, steps 1–4 all passing).
2. Both app deployments, back to back. I found no new dependency between the two apps in this candidate, so either goes first.
3. OwedBook's invitation settings (section 3.3).
4. Smoke (section 5).
5. The Gate D invitation check (section 8).

### 2.1 Why the migrations go first

| Candidate on a database without the migration | Behaviour | Source |
|---|---|---|
| Account & Billing without **0073** | Add a pharmacy refuses before any price is shown, and logs `store_quote_set_details missing (migration 0073 not applied)`. This is fail-closed by ruling: "continuing without 0073 rejected" | 0073 header lines 20–23; Account & Billing `src/server/storeOperations.ts:137-141`; `SCOPE_AMENDMENT_AND_RULINGS.md` "Five choices" (2) |
| OwedBook without **0074** | Saving a display name answers 503, "Your name could not be saved right now" | OwedBook `src/app/api/profile/name/route.ts:22-23` |
| OwedBook without **0072** | The audit page works, without the requester and checkout detail, and files rows the old way | OwedBook `src/services/auditLog.ts:26-29`, `src/components/admin-portal/auditDescribe.ts:135` |

### 2.2 What the apps on alpha today do between the migration and their own redeploy

Alpha's running revisions are **unverified (requires Director verification)**. The engineering evidence covers:
- the certified `main` builds, OwedBook `ebb8c6b` and Account & Billing `c7d0314`;
- the 007B builds whose functions these files replace.

For those builds:

| Old app on a database at 0074 | Behaviour | Source |
|---|---|---|
| OwedBook audit page (0072) | Keeps working. `admin_audit` keeps its signature and authority check and returns extra fields, which the old page ignores. An Owner now also sees the rows of removed pharmacies and of add-pharmacy steps before the pharmacy existed, in the old generic wording | 0072 header lines 3–33; Return 02 EC-10 ("the certified build's wording code reads a 0072 database without failing") |
| Account & Billing Add a pharmacy (0073) | Works exactly as before. The old build never calls `store_quote_set_details`, so `store_add_activate` inserts empty details for a new pharmacy, as 0070 did. That is the gap the customers reported, unchanged until the redeploy | 0073 header lines 20–21 |
| Profiles (0074) | No legitimate writer is blocked (W-1, Director ruling of 3 December). A customer session can no longer change a profile's email or id, or write an invalid name. The old builds have no name editor | 0074 header lines 29–39; `SCOPE_AMENDMENT_AND_RULINGS.md` W-1 |
| Invitations, sign-in, billing | Not touched by these migrations | 0072–0074 headers |

**Keep the gap short.** Between the apply and the Account & Billing redeploy, pharmacies added on alpha get no address details. Correcting them later needs the prepared support procedure, which this release does not run.

---

## 3. Alpha settings changed by this release

**How these were found:** the settings each app's code reads were compared between `main` and the candidate (`git grep process.env` over `src` and `next.config.js`).
- **Account & Billing:** no new name.
- **OwedBook:** three new server-only names, all for the dedicated invitation email.

### 3.1 OwedBook (`cyph-v1-owedbook-alpha`)

| Name | Kind | Status in this release | Set by the committed deploy files? |
|---|---|---|---|
| `INVITATION_TRANSPORT` | plain runtime setting | **NEW.** Selects the dedicated invitation email (section 7) | **No.** Not in `cloudbuild.yaml:102` or `stark-deploy.yaml` `runtime_env` |
| `RESEND_API_KEY` | secret (mail key) | **NEW for OwedBook.** Needed for the dedicated invitation email | **No.** `cloudbuild.yaml:101` mounts only `SUPABASE_SECRET_KEY`. No OwedBook mail-key secret exists in the records |
| `INVITATION_EMAIL_FROM` | plain runtime setting | **NEW, optional.** Unset means the code's default sender (`src/server/invitationMail.ts:31`) | **No** |
| `MAIL_RECIPIENT_POLICY` | plain | Confirm. Must stay `open`, or every invitation is blocked, because `MAIL_ALLOWLIST` is deliberately unset | Yes, `cloudbuild.yaml:102` |
| `SUPABASE_SECRET_KEY` | secret | Confirm. The dedicated path also uses it, to create the one-time link | Yes, `cloudbuild.yaml:101` |
| `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_APP_ENV`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | public | Unchanged; confirm | Yes: `deploy.sh:15-19`, build arguments and runtime |
| `APBM_BUILD_REVISION`, `APBM_BUILD_ARTIFACT_ID` | build identity | Unchanged; set by `deploy.sh` | Yes |
| `MAIL_ALLOWLIST`, `ALLOW_SYNTHETIC_SUBSCRIPTIONS` | plain | Stay unset | Deliberately not set (`cloudbuild.yaml:16`) |

### 3.2 Account & Billing (`cyph-v1-payment-alpha`)

**No setting is new or changed.** The code reads the same names as certified `main` `c7d0314`. Confirm these before the payment journeys:

| Name | Confirm |
|---|---|
| The seven secrets: `SUPABASE_SECRET_KEY`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `RESEND_API_KEY` (billing notices only), `STRIPE_EXPECTED_ACCOUNT`, `STRIPE_PRICE_STORES`, `STRIPE_PORTAL_CONFIGURATION` | Each holds an enabled version: `deploy.sh` checks this, metadata only, and aborts otherwise. **They must be the alpha payment sandbox's values, not the new QA sandbox's.** The webhook secret must be the alpha endpoint's own (`DEPLOYMENT_CHECKLIST.md` A3). Requires Director verification |
| `MAIL_RECIPIENT_POLICY` | `open` (`cloudbuild.yaml:105`) |
| `APA_PROMOTION_CODES` | **Stays unset** (ruling of 3 December; `cloudbuild.yaml:15`) |
| `BILLING_EMAIL_FROM`, `MAIL_ALLOWLIST`, `ALLOW_SYNTHETIC_SUBSCRIPTIONS`, `ALLOW_TEST_CLOCK` | Stay unset (`cloudbuild.yaml:15-17`) |
| Public names | Unchanged (`deploy.sh:15-19`) |

**Two notes for the Gate D payment journeys:**
- **Event routing defect (open by ruling).** Add-pharmacy invoice events are not classified by environment, so a foreign one is retried instead of ignored (`SCOPE_AMENDMENT_AND_RULINGS.md`, "Add-pharmacy event routing"). Confirm that no other deployment receives events from the alpha sandbox, and that no local listener is pointed at DEV while alpha is the consumer. Requires Director verification.
- **API versions.** The alpha webhook endpoint is recorded at API version `2025-01-27.acacia`. The code pins `2026-04-22.dahlia` for its own requests. This release does not change either.

### 3.3 Putting OwedBook's invitation settings on alpha

The committed `cloudbuild.yaml` does not carry them. Two ways:

**(a) For this release, with no file change. Recommended.** After `./deploy.sh` succeeds:

1. Create the mail-key secret, if the Director chooses a new one. The name follows the existing pattern; the Director decides it.
   ```bash
   gcloud secrets create cyph-owedbook-alpha-resend-api-key --replication-policy=automatic --project cyberize-nextjs-staging
   read -rsp 'Paste the mail key, then Enter: ' V && printf '%s' "$V" | gcloud secrets versions add cyph-owedbook-alpha-resend-api-key --data-file=- --project cyberize-nextjs-staging; unset V
   gcloud secrets add-iam-policy-binding cyph-owedbook-alpha-resend-api-key --project cyberize-nextjs-staging \
     --member "serviceAccount:sa-cyph-owedbook-alpha-runtime@cyberize-nextjs-staging.iam.gserviceaccount.com" \
     --role roles/secretmanager.secretAccessor
   ```
   - The value is typed into a hidden prompt, as in Account & Billing's checklist step A3.
   - Alternative: grant OwedBook's runtime account access to Account & Billing's existing `cyph-payment-alpha-resend-api-key`. That shares one key across both apps. It is the Director's choice; I recommend a separate secret.
2. Add the settings to the service. This creates a new revision of the same image, so build-info still shows `2c1ee17…`.
   ```bash
   gcloud run services update cyph-v1-owedbook-alpha --region us-east1 --project cyberize-nextjs-staging \
     --update-secrets RESEND_API_KEY=cyph-owedbook-alpha-resend-api-key:latest \
     --update-env-vars INVITATION_TRANSPORT=dedicated
   ```
   - Add `INVITATION_EMAIL_FROM` only if the Director wants a sender other than the code default.
   - Whichever sender is used, its domain must be verified in the mail account that the key belongs to (section 7).
3. Confirm `https://cyph-v1-owedbook-alpha.cyberizedev.com/api/build-info` reports `"invitationTransport":"dedicated"`.

**Drift warning:**
- The next `./deploy.sh` for OwedBook runs `gcloud run deploy --set-env-vars … --set-secrets …` (`cloudbuild.yaml:101-102`). Per the gcloud reference, these flags replace the service's entire lists, so the invitation settings disappear and invitations quietly fall back to the generic email.
- Step 2 must be repeated after every OwedBook deploy until (b) is done.
- Build-info shows the fallback.

**(b) Permanent:** add the secret and the setting to `cloudbuild.yaml` (and `stark-deploy.yaml`). That is a deployment-file change outside this certified candidate, so it needs its own release and QA.

### 3.4 Sign-in email template and sign-in service settings

This release changes none of them; the order excluded them. They need confirming only, and all **require Director verification** on DEV's Auth settings:

- **The magic-link email template** must be the approved template, which builds the link as `{{ .RedirectTo }}?token_hash=…` (APBM-007A template rule, cited at OwedBook `src/server/invitationMail.ts:142-143`). Ordinary sign-in on both apps depends on it, and so does the generic (hosted) invitation email.
- **The redirect allow-list** must include `https://cyph-v1-owedbook-alpha.cyberizedev.com/api/auth/confirm` and `https://cyph-v1-payment-alpha.cyberizedev.com/api/auth/confirm`.
- **DEV Auth's email sending** (its sender and mail server) must work. Ordinary sign-in and hosted invitations go through it.
- **The dedicated invitation email does not use the template or the allow-list.** OwedBook creates the one-time link with the admin API and builds the address itself (`invitationMail.ts:84-91`).
- **Known risk carried from Rework 01 (R-1).** Whether Cloud Run's request log records the confirmation address with its query could not be determined from the files. Do not copy links from logs.

---

## 4. Deploy commands

**Which commit:** deploy the certified commits themselves, from `qa/customer-feedback-01`, at exactly the SHAs above.
- `deploy.sh` labels the build with `git rev-parse HEAD` and refuses a dirty upload (`deploy.sh:60-86`).
- If the branch is first merged to `main` with a merge commit, the running revision becomes the merge commit, not the certified SHA. Deploy from `main` only if its HEAD is exactly the certified SHA.
- Files under `agent_docs/` are not uploaded. The untracked session file, the QA Executor's `QAM/` folder and the 11 retained ZIPs therefore do not make the upload dirty.

**Before either deploy, record what alpha runs now.** This is needed for rollback and settles "revision unverified":
```bash
gcloud config get-value account                       # must be the expected account in stark-deploy.yaml
curl -s https://cyph-v1-owedbook-alpha.cyberizedev.com/api/build-info
curl -s https://cyph-v1-payment-alpha.cyberizedev.com/api/build-info
gcloud run services describe cyph-v1-owedbook-alpha --region us-east1 --project cyberize-nextjs-staging --format='value(status.latestReadyRevisionName,status.traffic)'
gcloud run services describe cyph-v1-payment-alpha  --region us-east1 --project cyberize-nextjs-staging --format='value(status.latestReadyRevisionName,status.traffic)'
```

**OwedBook:**
```bash
cd /home/moose/NEXTJS/CYBER_PHARMA/cyph-v1-dev
git switch qa/customer-feedback-01                    # Director only
git rev-parse HEAD                                    # 2c1ee17bacd5b8adb130997b50bf54288190acae
./deploy.sh
```
Then section 3.3 (a), steps 1–3.

**Account & Billing:**
```bash
cd /home/moose/NEXTJS/CYBER_PHARMA/cyph-payment-portal-dev-v1
git switch qa/customer-feedback-01                    # Director only
git rev-parse HEAD                                    # fabfaea11d73a418d010aa19c555dca3fd7677c4
./deploy.sh
```

**Expected from each `./deploy.sh`:**
- `🛡️ Upload boundary clean`.
- Account & Billing only: `🔐 All 7 runtime secrets hold an enabled version`.
- `Source: <full SHA>` with no `-dirty`.
- `✅ Deployment Sequence Complete`.
- An `Image digest: sha256:…` line. The script exits 1 if the service is not on a digest-pinned image.

**Confirm the running revision:**

| App | Address | Must show |
|---|---|---|
| OwedBook | `https://cyph-v1-owedbook-alpha.cyberizedev.com/api/build-info` | `"app":"ob"`, `"revision":"2c1ee17bacd5b8adb130997b50bf54288190acae"`, `"artifactId":"owedbook-alpha-2c1ee17bacd5-<UTC time>"`, `"invitationTransport":"dedicated"` (after 3.3) |
| Account & Billing | `https://cyph-v1-payment-alpha.cyberizedev.com/api/build-info` | `"app":"pp"`, `"revision":"fabfaea11d73a418d010aa19c555dca3fd7677c4"`, `"artifactId":"payment-alpha-fabfaea11d73-<UTC time>"` |

The artifact ID format comes from `deploy.sh:90-91`.

---

## 5. After-deploy smoke: the five quickest checks

| # | Check | Pass | Effects |
|---|---|---|---|
| 1 | OwedBook build-info | Revision `2c1ee17…`, and `invitationTransport` `dedicated` | none |
| 2 | Account & Billing build-info | Revision `fabfaea…` | none |
| 3 | `node scripts/dev-verify.mjs --manifest "$MAN"` (section 1 settings, from OwedBook) | Ledger 74, equal to the manifest; 34 / 14 / 108; same catalogue fingerprint as `catalog-after.json`. This shows 0072–0074 are in effect | none (read-only transaction) |
| 4 | Sign in to OwedBook alpha as an existing test Owner. Open **Audit log**, then **Profile** | The audit page loads with no "unavailable" message. The Profile page shows the editable display name, which needs 0074 at save time. Do not save | Sign-in session; the audit page's audited reads append their usual audit rows. No business data changes |
| 5 | Sign in to Account & Billing alpha as the same Owner. Open the dashboard, then **Add a pharmacy** | The dashboard loads. The form shows the address, phone and pharmacy software fields. Do not submit: submitting creates a quote and an NPI hold | Sign-in session only |

**The payment journeys** (a real paid add, checking the details land via 0073's `store_add_activate`) and **the invitation check** (section 8) are Gate D work, not smoke.

---

## 6. Rollback

| What | Can it be rolled back? | How |
|---|---|---|
| OwedBook app | **Yes** | Move traffic to the revision recorded before the deploy: `gcloud run services update-traffic cyph-v1-owedbook-alpha --region us-east1 --project cyberize-nextjs-staging --to-revisions <previous revision>=100`. The old revision has its own old settings, so invitations go back to the generic email. The old build works on a database at 0074 (section 2.2) |
| Account & Billing app | **Yes** | The same command for `cyph-v1-payment-alpha`. Pharmacies added while rolled back get no details, as before |
| OwedBook invitation settings only | **Yes** | `gcloud run services update cyph-v1-owedbook-alpha --region us-east1 --project cyberize-nextjs-staging --remove-env-vars INVITATION_TRANSPORT` gives hosted at once. Optionally `--remove-secrets RESEND_API_KEY` as well |
| Secret created in 3.3 | Yes, by deleting it | `gcloud secrets delete …` once nothing mounts it |
| Migrations 0072–0074 on DEV | **No** | No down migration exists, the runner has none, and DEV is never reset. Behaviour can be moved back only by a new, reviewed, rehearsed forward migration that re-creates the 0070/0071 bodies (each header names its source). Dropping `profiles_guard_write` that way would reopen the email-edit hole closed by ruling RB-5 |
| Data written after the release | **No** | Saved details, saved names, audit rows, invitations, payments |
| Emails sent | **No** | Invitation and sign-in emails cannot be recalled |
| Database restore | **NOT PROVEN** | No dump and no rehearsed restore exist |
| Images pushed | Not needed | They stay in Artifact Registry, unused |

**If the apply stops part-way:** this is not a rollback case. The failed file rolled back alone. Fix forward by resuming the same command once the cause is understood (section 1.7, S-6).

---

## 7. Coach complaint — alpha invitation email

**The complaint (APP-001, Coach's walkthrough of 1 December 2026, on an older alpha build):** the invitation arrived as a generic sign-in email that says nothing about the pharmacy, the role or who sent it.
- **Cause, for builds before this candidate:** OwedBook sent invitations only through the hosted sign-in service (`signInWithOtp`), passing just the address and return address. The template has nothing else to show.
- Source: OwedBook `agent_docs/RESPONSES/response_2026-12-02_153439_cf-rwo01-readonly-recon.md`, section 7; the current hosted path is `src/server/invitationMail.ts:139-147`.

### 7.1 Exact setting names (OwedBook, server-only)

| Purpose | Name | Source |
|---|---|---|
| Invitation transport | `INVITATION_TRANSPORT` | `src/server/invitationMail.ts:37`; `src/app/api/build-info/route.ts:7`; `.env.example:25` |
| Mail key | `RESEND_API_KEY` | `src/server/invitationMail.ts:38`, `:46`; `.env.example:26` |
| From address | `INVITATION_EMAIL_FROM` | `src/server/invitationMail.ts:94`; default `INVITATION_EMAIL_FROM_DEFAULT` at `:31`; `.env.example:27` |

### 7.2 What activates the dedicated email

**`INVITATION_TRANSPORT=dedicated`** (trimmed, any letter case) **and** a non-empty `RESEND_API_KEY`. Both are required.
- A key alone changes nothing.
- Any other transport value means the generic email.
- Source: `src/server/invitationMail.ts:14-16`, `:36-40`; Director ruling D-3.
- `/api/build-info` reports which transport the running build selected, as one of three words: `dedicated`, `hosted`, or `hosted (dedicated requested, mail key missing)`. It never shows the key (`src/app/api/build-info/route.ts:5-8`).

### 7.3 Each missing or invalid setting

The invite screen's message for each delivery result comes from `src/components/admin-portal/LiveStaffPanel.tsx:28-32`. The send result itself comes from `src/server/staff.ts:69-70`.

| Setting state | What the app does | Inviter is told | Source |
|---|---|---|---|
| `INVITATION_TRANSPORT` missing | **Sends the generic sign-in email** (hosted). Build-info shows `hosted` | "Invitation email sent." | `invitationMail.ts:37`, `:139-147` |
| `INVITATION_TRANSPORT` any value other than `dedicated` (for example a typo) | **Sends the generic sign-in email**, without any warning. Build-info shows `hosted` | "Invitation email sent." | `invitationMail.ts:37` |
| `dedicated`, but `RESEND_API_KEY` missing or empty | **Sends the generic sign-in email.** Build-info shows `hosted (dedicated requested, mail key missing)` | "Invitation email sent." | `invitationMail.ts:38`, `:40`; `build-info/route.ts:8` |
| `dedicated`, with a key the mail service refuses (wrong, revoked, or lacking permission) | **Reports a send failure.** The mail service answers with a refusal, the result is `rejected`, delivery is `failed`. No email is sent, and there is **no** fallback to the generic email. The invitation stays pending, and the claimed attempt counts against the limit (5 attempts, 60 seconds apart) | "Invitation saved. The email was not sent; use Resend." | `invitationMail.ts:95-98`, `:134-137`; `LiveStaffPanel.tsx:32`; 0064 attempt limits (recon section 7) |
| `INVITATION_EMAIL_FROM` missing | **Sends the dedicated email from the code's default sender.** It works only if that sender's domain is verified in the mail account the key belongs to | "Invitation email sent." | `invitationMail.ts:31`, `:94` |
| `INVITATION_EMAIL_FROM` malformed, or its domain not verified for that key | **Reports a send failure**, as for a refused key | "Invitation saved. The email was not sent; use Resend." | `invitationMail.ts:97-98` |
| Mail service times out, returns a server error, 408, 409 or 429, or answers success without a message id | **Another behaviour: "unconfirmed".** The email may or may not have been sent | "Invitation saved. We could not confirm that the email was sent. Ask the person to check their inbox first. Use Resend only if nothing arrived: a resend replaces the earlier link." | `invitationMail.ts:95-99`, `:136`; `LiveStaffPanel.tsx:31` |
| `MAIL_RECIPIENT_POLICY` not `open` (and `MAIL_ALLOWLIST` unset, as on alpha) | **Another behaviour: "blocked".** No email by either path, and no attempt is used | "Invitation saved. Email delivery is disabled for this address in this environment." | `invitationMail.ts:121-122`; `src/server/mailGuard.ts:20-24`; `LiveStaffPanel.tsx:30` |
| `dedicated` with a key, but the invitation's pharmacy facts are unreadable, or the one-time link is refused | **Reports a send failure** | "Invitation saved. The email was not sent; use Resend." | `invitationMail.ts:83`, `:87-89`, `:137` |

**Two points the table implies:**
- With the transport set to `dedicated` and a valid key, a failure never falls back to the generic email.
- A missing transport or a missing key always falls back to the generic email, and the inviter is told "Invitation email sent." Only build-info shows the difference.

### 7.4 Alpha's actual configuration

| Item | What the records show | Status |
|---|---|---|
| `INVITATION_TRANSPORT` on `cyph-v1-owedbook-alpha` | Not set by the committed deploy files: `cloudbuild.yaml:102` sets only the four public names and `MAIL_RECIPIENT_POLICY`; `stark-deploy.yaml` `runtime_env` does not list it. A service deployed only from these files selects **hosted** | **Requires Director verification** |
| `RESEND_API_KEY` on OwedBook alpha | Not mounted: `cloudbuild.yaml:101` mounts only `SUPABASE_SECRET_KEY`. No OwedBook mail-key secret appears in the records (`stark-deploy.yaml` `secrets.items` lists one) | **Requires Director verification** |
| `INVITATION_EMAIL_FROM` on OwedBook alpha | Not set by the deploy files | **Requires Director verification** |
| Sender domain verified in the mail account | Not recorded for OwedBook. Account & Billing's billing notices use the same domain by default (`stark-deploy.yaml` `BILLING_EMAIL_FROM` comment), but the records do not show that domain verified for the key OwedBook will use | **Requires Director verification** |
| Alpha's running OwedBook revision | Unverified (`SCOPE_AMENDMENT_AND_RULINGS.md` "Alpha revision"). Any build before this candidate has no dedicated transport at all | **Requires Director verification** (section 4, "record what alpha runs now") |

**Conclusion:** deploying `2c1ee17` with `./deploy.sh` alone leaves the Coach's complaint in place, because invitations stay generic. The complaint is answered only after section 3.3 (a) and a passing section 8.

---

## 8. Gate D check — dedicated invitation email on alpha (Director, after deployment)

**Purpose:** prove on alpha that one invitation arrives as the dedicated invitation email, and that the recipient can accept it. This check sends one real email; it is a Gate D action after deployment, not preparation.

### 8.1 Preconditions

1. Section 5 smoke checks 1–3 pass.
2. OwedBook build-info shows **`"invitationTransport":"dedicated"`**. Any other word: stop. The check stays open, and section 7.3 says why.
3. A test Owner on alpha with one live test pharmacy. Its name must start with something obviously test-like.
4. **An approved test inbox** that the Director controls, which is not yet a member of that pharmacy. `MAIL_RECIPIENT_POLICY=open` admits it on DEV.
5. A second, private browser window for the recipient.

### 8.2 Steps

1. Note the time in UTC.
2. Signed in as the test Owner on `https://cyph-v1-owedbook-alpha.cyberizedev.com`, open the test pharmacy's people page. Invite the test inbox as **Member**.
3. Record the message the screen shows. Expected: **"Invitation email sent."** Any other message: record it, stop, and see section 7.3.
4. In the test inbox, wait for one new email and record:
   - **Subject:** expected exactly `You're invited to <test pharmacy name> on Pharmacy Books` (`src/server/invitationEmail.ts:60`).
   - **Sender:** display name and domain only.
   - **Body:**
     - it names the inviter as "<name> (the account owner)", or the Owner's address if no name is saved;
     - it names the pharmacy and the role "Member";
     - it says "This is an invitation. It is not a sign-in you asked for…";
     - it has one button, "Open your invitation";
     - it shows the app's plain address for recovery;
     - it shows an expiry time in UTC.
   - **Link count:** exactly one link carrying a token (ruling D-15).
5. **If only a generic sign-in email arrives** (no pharmacy, role or inviter; the hosted template's subject), the dedicated invitation check **stays OPEN**. Record the build-info word and stop. Do not count acceptance through the generic email as passing this check.
6. In the private window, open the button's link. Expected:
   - the "Finish signing in" page;
   - press **Sign in**, which goes to the Invitations page;
   - press **Accept invitation**.
7. Confirm acceptance:
   - the recipient sees the test pharmacy in OwedBook;
   - in the Owner's window, the people list shows the test inbox as a Member with access now.

### 8.3 Recording rules

- **Do not capture the link or token.** Do not paste it, screenshot the address bar or the email's link target, forward the email, or copy it from any log.
- Describe the link only as "one link to the app's confirmation page".
- The record holds:
  - time;
  - build-info word;
  - screen message;
  - subject (with the pharmacy name);
  - sender domain;
  - the body items present or missing;
  - link count;
  - whether acceptance worked.

### 8.4 Result

| Item | Result |
|---|---|
| Build-info `invitationTransport` | |
| Screen message after Invite | |
| Email arrived (time, UTC) | |
| Subject matches `You're invited to … on Pharmacy Books` | yes / no |
| Body names pharmacy, role, inviter; says it is an invitation; one button; plain recovery address; UTC expiry | yes / no (list any missing) |
| Exactly one token-bearing link | yes / no |
| Recipient accepted; pharmacy visible; Owner sees the Member | yes / no |
| **Check** | **PASS** only if every row is yes and the email was the dedicated one. Otherwise **OPEN** |

**Afterwards:** removing the test member is the Director's choice. It is a data change, and the invitation keeps its history (CF-10).

---

## 9. Glossary

| Term | Meaning |
|---|---|
| Alpha | The two Cloud Run services `cyph-v1-owedbook-alpha` and `cyph-v1-payment-alpha` in project `cyberize-nextjs-staging`, region us-east1, both using the DEV database |
| DEV | The shared Supabase project `yrsuwikjnbmvpznrgydb` |
| SCRATCH | The separate rehearsal Supabase project, never DEV |
| Migration | A numbered SQL file in OwedBook `supabase/migrations/` that changes the database |
| Ledger | `apbm_migrations.ledger`: one row per applied migration, with its fingerprint. The runner refuses a ledger that is not an unchanged prefix of the files |
| Manifest / inventory | `migration-inventory.json`: every migration's name and fingerprint, plus the baseline's. The apply runs only if the files on disk equal it |
| Catalogue / fingerprint | A read-only snapshot of DEV's schema (tables, columns, policies, functions, constraints, indexes, triggers, enums, default privileges) and its SHA-256 |
| Before-picture / after-picture | The catalogue, guard and compatibility receipts taken before and after the apply |
| Guard | `dev-apply-guard.mjs`: read-only checks of the ledger, data counts (as digests), privileges and the test-clock refusal |
| Compatibility check | `dev-compat-check.mjs`: existing members' and owners' reads, run in a transaction that is always rolled back |
| Forward only | Problems are fixed with a new, reviewed migration. Nothing is reset or replayed on DEV |
| Fail closed | When something needed is missing, the app refuses rather than continuing without it |
| Build information | Each app's `/api/build-info`: app, revision, artifact ID, and for OwedBook the invitation transport word |
| Revision (Git) | The commit SHA a build was made from |
| Revision (Cloud Run) | One deployed configuration of a service: image plus settings. A settings change makes a new one |
| Hosted invitation email | The generic sign-in email sent by the sign-in service's template, with no pharmacy, role or inviter |
| Dedicated invitation email | OwedBook's own invitation message, naming pharmacy, role and inviter, sent through the mail service with one one-time link |
| Mail guard | OwedBook's recipient check. `MAIL_RECIPIENT_POLICY=open` admits any single valid address on DEV only |
| Mail key | The mail service API key, held in Secret Manager and mounted as `RESEND_API_KEY` |
| Secret Manager | Google Cloud's store for secret values. Services read them at runtime |
| Gate Q / Gate D | QA certification of the exact pair / proof on the deployed system |
| Smoke | Quick checks that the release is live, with no business data change |
| Restore NOT PROVEN | No database dump exists and no restore has been rehearsed |
| Quiet window | A period with no one using alpha, so the apply takes its locks and the data counts stay comparable |

---

*Prepared from the candidate code at the two commits and the committed deployment and apply records. No DEV, alpha or cloud access; no settings file opened; no email sent; no Git mutation; no product file edited.*
