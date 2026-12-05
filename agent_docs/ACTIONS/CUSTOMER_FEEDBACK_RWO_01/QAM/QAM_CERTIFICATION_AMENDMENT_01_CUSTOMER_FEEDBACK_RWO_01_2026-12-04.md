# Gate Q Certification — Amendment 01 — `CUSTOMER_FEEDBACK_RWO_01`

**Issued by:** the QA Lead · **To:** the Director · **Date:** 4 December 2026 (Asia/Dhaka)

**Amends:** `QAM_CERTIFICATION_CUSTOMER_FEEDBACK_RWO_01_GATE_Q_2026-12-04.md`, SHA-256 `3d577da783876f4597b0706ba7a4e48d0bdd84d321934030e11992b35fe6bdd0`. That file is not edited. This amendment is read with it.

The verdict, the candidate, the findings and every other section are unchanged.

## 1. What changes

Section 7 of the certificate listed five conditions before merge and deploy. Conditions 2 and 3 are replaced.

| # | As issued | As amended |
|---|---|---|
| 2 | The Director's commit of the QA records, before the merge | The QA records are committed **after Gate D**, in one closeout commit with the DEV apply evidence, the Engineer's records and the Gate D report |
| 3 | Only the certified branch merges to `main`; afterwards a read-only match check shows each `main` commit holds the certified files | Only the certified branch merges to `main`, **by fast-forward**, so `main` is exactly the certified commit: OwedBook `2c1ee17bacd5b8adb130997b50bf54288190acae`, Account & Billing `fabfaea11d73a418d010aa19c555dca3fd7677c4`. Equal SHAs are the proof. No separate match check is needed |

Conditions 1, 4 and 5 stand.

## 2. Why

Committing the records first would add a commit on top of the certified one. The deployed apps would then report a SHA that is not the certified SHA. The records live under `agent_docs/`, which is never uploaded in a deploy, so leaving them uncommitted changes nothing that ships. Deploying the certified commits themselves keeps the build-information page, the certificate and the Gate D record all naming the same two SHAs.

This was a sequencing error in the certificate as I issued it. The Director caught the conflict with decision D-5 of the Gate D plan.

## 3. What this asks of the Director until the closeout commit

- Do not run `git clean` in either checkout. The QA records folder in Account & Billing and the retained ZIPs are untracked.
- The four review ZIPs also exist in the project and in the QA workspace, so the evidence does not depend on one copy.

## 4. Status recorded with this amendment

- **Condition 1 is met.** The QA Executor's cleanup is accepted by the QA Lead: servers and containers removed, ports free, evidence kept, secret scans clean before and after, 99 record paths listed for the closeout commit, both real settings files unchanged.
- **Director's decisions of 4 December,** recorded as given: the DEV migration risk is accepted, including that no restore is proven; OwedBook gets its own mail key; the default sender is used, subject to its domain being verified in the same mail account; alpha is kept quiet from the start of the migration until the smoke checks pass, and the customer tester is told first; both `main` branches are fast-forwarded to the certified SHAs.

At closeout the QA Executor installs this amendment beside the certificate in the QA records folder, byte for byte.

---

## Glossary

- **Closeout commit** — the one commit, after Gate D, that puts the QA and deployment records into the repositories.
- **Fast-forward** — moving `main` to an existing commit without creating a new one.
- **Match check** — a read-only comparison of a commit against the files QA tested. Not needed when the commit is the tested commit.
