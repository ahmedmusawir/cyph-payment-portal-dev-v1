# QAM cleanup report — CUSTOMER_FEEDBACK_RWO_01

**Gate Q — PASS WITH KNOWN RISK.** The certificate covers OwedBook `2c1ee17bacd5b8adb130997b50bf54288190acae` and Account & Billing `fabfaea11d73a418d010aa19c555dca3fd7677c4`. Payment journeys are carried to Gate D on alpha.

**Decision requested through the Director** — QA Lead acceptance of Q5 cleanup. The Director owns the records commit.

The Gate Q certificate was copied byte for byte to `QAM_CERTIFICATION.md`. SHA-256 `3d577da783876f4597b0706ba7a4e48d0bdd84d321934030e11992b35fe6bdd0`. The QA Lead’s 13 dispositions were appended as issued. Earlier QA proposals were preserved. The four review package hashes are recorded in `QAM_STATE.md`.

## Removed

- Stopped the two QA app servers, the two local launchers and their shells, and the QA gateway. After cleanup, verified no TCP or UDP listeners on 3100, 3101, or 5600–5699.
- Removed 13 QA containers and their writable data and Docker logs. 6 were running at entry. The removal included both sign-in services, their clones, and the old API lane.
- Removed 27 directory trees and 235 standalone files or symlinks from `QA_Q2_TRACK_1`. This included build outputs and .next folders, dependency installs and caches, disposable exports and fixtures, browser engines and state, captured mail, raw logs, and QA credential material. The scan for remaining builds found zero .next folders. Of the trace files under build folders, 20 were present at entry and removed with those trees.
- Workspace directory trees removed: `.config`, `.npm`, `a02`, `billing`, `billing-alpha`, `billing-main`, `browser-engines`, `cache`, `owedbook`, `owedbook-alpha`, `owedbook-main`, `prod-reproof`, `q4-rw01/__pycache__`, `q4-rw01/billing`, `q4-rw01/billing-bound`, `q4-rw01/billing-npm-initial-next`, `q4-rw01/billing-webpack`, `q4-rw01/initial-copy-attempt`, `q4-rw01/owedbook`, `q4-rw01/owedbook-bound`, `q4-rw01/owedbook-bound-npm-initial-next`, `q4-rw01/owedbook-bound-webpack`, `q4-rw01/owedbook-npm-initial-next`, `q4-rw01/owedbook-reproof-main`, `q4-rw01/owedbook-webpack`, `qa-font`, `qa-saira`.

### QA container inventory

- `qa-q2-track1-auth2-q4-short-otp` (exited at entry)
- `qa-q2-track1-auth` (running at entry)
- `qa-q2-track1-auth2-short-otp` (exited at entry)
- `qa-q2-track1-auth-before-q4` (exited at entry)
- `qa-q2-track1-auth2-email-auto-confirm` (exited at entry)
- `qa-q2-track1-auth2-email-provider-off` (exited at entry)
- `qa-q2-track1-auth2` (running at entry)
- `qa-q2-track1-auth-before-resume-defaults` (exited at entry)
- `qa-q2-track1-api-old` (running at entry)
- `qa-q2-track1-api` (running at entry)
- `qa-q2-track1-mail` (running at entry)
- `qa-q2-track1-auth-init` (exited at entry)
- `qa-q2-track1-db` (running at entry)

## Verified absent at entry

- The dedicated capture sender on 5627 and the five a02/Q4 dev trace files previously removed in Q4.
- QA Docker mounts, named volumes and dedicated networks. No container data was mounted outside the QA workspace. Seven of the Docker containers were already stopped at entry.

## Kept and scanned

- Four hash-verified review ZIPs and their four indexes for audit: `FILE_INDEX.json`, `a02/FILE_INDEX.json`, `q4-prod-reproof/FILE_INDEX.json`, `q4-rw01/FILE_INDEX.json`. Full content manifests bind the evidence to the candidate. Reusable helpers cover read-only commit matching, controlled source export, and route-export review.
- Only the five files listed below remain in `QA_Q2_TRACK_1`. The QAM evidence and tools folders contain byte-identical copies.

- `q4-rw01/match-commit.py`
- `q4-rw01/snapshot.py`
- `q4-rw01/route-scan.cjs`
- `q4-rw01/evidence/owedbook-content-manifest.json`
- `q4-rw01/evidence/billing-content-manifest.json`

- Before cleanup, scanned 103 files and 207 expanded ZIP members for credential and session patterns and one distinct stable QA credential value available in the owned fixtures. Zero matches.
- After cleanup, scanned 104 files, including this report, and 207 expanded ZIP members. Zero credential or session pattern matches. The final scan used patterns after removal of the QA credential sources. Synthetic positive and clean controls passed.

## Protected records and environment metadata

The sandbox setup and key, Engineer folders, and walk stack were excluded. Walk container identities, start times and statuses matched at entry and close. The 11 older untracked QA ZIPs retained their size and modification time. Both candidate heads remained unchanged, with clean tracked files and no staged paths. No records from this closeout were found outside the Account & Billing QAM directory in either checkout. Other untracked records were the Engineer’s deployment return and session notes.

Both real .env.local files had the same size and modification time at entry and close. Only metadata was read.

| Checkout | .env.local size and mtime |
|---|---|
| OwedBook | 2782 bytes · 2026-11-20 09:39:50.686494145 +0600 |
| Account & Billing | 2130 bytes · 2026-11-20 09:39:50.756806564 +0600 |

## Director commit list

The following 99 paths are relative to `agent_docs/ACTIONS/CUSTOMER_FEEDBACK_RWO_01/QAM/` in Account & Billing. Total **7675064 bytes**, including this report. Nothing was staged.

- `AC_EVIDENCE_MATRIX.md`
- `FILE_INDEX.json`
- `FINDINGS.md`
- `HANDOFFS/CUSTOMER_FEEDBACK_RWO_01_Q2_TRACK1_REVIEW_a01.zip`
- `HANDOFFS/CUSTOMER_FEEDBACK_RWO_01_Q2_TRACK1_REVIEW_a02.zip`
- `HANDOFFS/CUSTOMER_FEEDBACK_RWO_01_Q4_PRODREPROOF_REVIEW_a01.zip`
- `HANDOFFS/CUSTOMER_FEEDBACK_RWO_01_Q4_RW01_REVIEW_a01.zip`
- `QAM_CERTIFICATION.md`
- `QAM_CLEANUP_REPORT.md`
- `QAM_EXECUTION_REPORT.md`
- `QAM_STATE.md`
- `QA_EXECUTOR_PROMPT_Q2_TRACK_1_KICKOFF_CUSTOMER_FEEDBACK_RWO_01_2026-12-03.md`
- `QA_LEAD_REVIEW_RETURN_03_AND_Q2_PLAN_V2_CUSTOMER_FEEDBACK_RWO_01_2026-12-03.md`
- `QA_LEAD_W1_CLEARANCE_AND_Q2_PLAN_AMENDMENT_01_CUSTOMER_FEEDBACK_RWO_01_2026-12-03.md`
- `REVIEW_START_HERE.md`
- `a02/AC_EVIDENCE_MATRIX.md`
- `a02/FILE_INDEX.json`
- `a02/FINDINGS.md`
- `a02/QAM_EXECUTION_REPORT.md`
- `a02/QAM_STATE.md`
- `a02/REVIEW_START_HERE.md`
- `a02/evidence/audit-page-edge-sql.txt`
- `a02/evidence/audit-transfer-replacement.txt`
- `a02/evidence/audit-visible-removal-cardinality.txt`
- `a02/evidence/auth-confirmation-original.jsonl`
- `a02/evidence/auth-confirmation.jsonl`
- `a02/evidence/auth-settings-results.jsonl`
- `a02/evidence/auth-short-expiry.jsonl`
- `a02/evidence/auth2-results.jsonl`
- `a02/evidence/billing-bundle-scan.json`
- `a02/evidence/dedicated-followup.jsonl`
- `a02/evidence/dedicated-results.jsonl`
- `a02/evidence/edge-ui.jsonl`
- `a02/evidence/effects.txt`
- `a02/evidence/final-owedbook.jsonl`
- `a02/evidence/handoff-first.jsonl`
- `a02/evidence/handoff.jsonl`
- `a02/evidence/instrument-corrections.jsonl`
- `a02/evidence/invitation-engines.jsonl`
- `a02/evidence/owedbook-bundle-scan.json`
- `a02/evidence/presentation-results.jsonl`
- `a02/evidence/privacy-log-counts.json`
- `a02/evidence/reference-matrix.jsonl`
- `a02/evidence/registration.jsonl`
- `a02/evidence/resume-browser.jsonl`
- `a02/evidence/run-builds.txt`
- `a02/evidence/sign-in-engines.jsonl`
- `a02/evidence/sign-in-webkit-followup.jsonl`
- `a02/evidence/staff-history.jsonl`
- `a02/evidence/transport-words.jsonl`
- `evidence/EN-13-trigger.txt`
- `evidence/admin-audit-function.diff`
- `evidence/audit-detail-function.diff`
- `evidence/audit-page-limit.txt`
- `evidence/audit-removed-only.txt`
- `evidence/audit-viewer-field-matrix.jsonl`
- `evidence/baseline-ledger-summary.txt`
- `evidence/billing-browser-scan.json`
- `evidence/billing-content-manifest.sha256`
- `evidence/billing-env-exclusions.txt`
- `evidence/billing-path-diff.tsv`
- `evidence/bundle-scanner-self-test.json`
- `evidence/commands-and-exit-results.txt`
- `evidence/content-manifest-fingerprints.sha256`
- `evidence/ledger-0071.txt`
- `evidence/ledger-0074.txt`
- `evidence/local-mail-count.json`
- `evidence/migration-out-of-order.txt`
- `evidence/migration-rollback-and-repeat.txt`
- `evidence/owedbook-browser-scan.json`
- `evidence/owedbook-content-manifest.sha256`
- `evidence/owedbook-env-exclusions.txt`
- `evidence/owedbook-path-diff.tsv`
- `evidence/privacy-scan.txt`
- `evidence/profile-probes.txt`
- `evidence/public-browser.jsonl`
- `evidence/signup-trigger.json`
- `evidence/store-add-activate-function.diff`
- `evidence/stored-audit-after.txt`
- `evidence/stored-audit-before.txt`
- `evidence/title-browser.jsonl`
- `q4-prod-reproof/CONSOLIDATED_TRACK_1.md`
- `q4-prod-reproof/FILE_INDEX.json`
- `q4-prod-reproof/FINDINGS.md`
- `q4-prod-reproof/QAM_EXECUTION_REPORT.md`
- `q4-prod-reproof/QAM_STATE.md`
- `q4-prod-reproof/REVIEW_START_HERE.md`
- `q4-rw01/CUSTOMER_FEEDBACK_RWO_01_REWORK_01_RETURN.md`
- `q4-rw01/FILE_INDEX.json`
- `q4-rw01/FINDINGS.md`
- `q4-rw01/QAM_EXECUTION_REPORT.md`
- `q4-rw01/QAM_STATE.md`
- `q4-rw01/QA_EXECUTOR_PROMPT_Q4_REWORK_01_VERIFY_CUSTOMER_FEEDBACK_RWO_01_2026-12-03.md`
- `q4-rw01/REVIEW_START_HERE.md`
- `q4-rw01/evidence/billing-content-manifest.json`
- `q4-rw01/evidence/owedbook-content-manifest.json`
- `q4-rw01/tools/match-commit.py`
- `q4-rw01/tools/route-scan.cjs`
- `q4-rw01/tools/snapshot.py`
