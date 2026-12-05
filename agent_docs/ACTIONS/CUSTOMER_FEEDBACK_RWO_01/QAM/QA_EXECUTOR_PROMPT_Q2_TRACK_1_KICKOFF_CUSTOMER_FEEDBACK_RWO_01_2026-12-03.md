# QA Executor Kickoff — Q2 Track 1 (isolated) — `CUSTOMER_FEEDBACK_RWO_01`

**From:** the QA Lead, released by the Director · **To:** the QA Executor · **Date:** 3 December 2026 · **Revision:** 2 (replaces the earlier copy of the same name)

The Director pointing you at this file is the release of Q2 Track 1. Nothing else is released by it.

This run follows `QAM_PLAYBOOK.md` v1.0: verify at entry (§10), run continuously (§10), stop only for the eight stop types (§11), return one indexed package (§13). **A product failure is a finding, never a stop.**

## 0. Documents

Three files are in `~/Downloads/`:

1. this kickoff;
2. `QA_LEAD_REVIEW_RETURN_03_AND_Q2_PLAN_V2_CUSTOMER_FEEDBACK_RWO_01_2026-12-03.md` — the approved plan. Part Two, section 8 (Parts A to G) and section 14 govern the checks;
3. `QA_LEAD_W1_CLEARANCE_AND_Q2_PLAN_AMENDMENT_01_CUSTOMER_FEEDBACK_RWO_01_2026-12-03.md` — section 4 adds EN-13, rewrites E-3 and adds E-7 to E-11.

Copy all three into the QAM folder (section 3) and record each one's SHA-256 in `QAM_STATE.md`. That is the plan identity for this run.

## 1. The bound candidate

| Repository | Local checkout | Branch | Full SHA |
|---|---|---|---|
| OwedBook | `~/NEXTJS/CYBER_PHARMA/cyph-v1-dev` | `qa/customer-feedback-01` | `f2d1b4c3bc2f179045e11598d5d195a5f0202402` |
| Account & Billing | `~/NEXTJS/CYBER_PHARMA/cyph-payment-portal-dev-v1` | `qa/customer-feedback-01` | `5d4c4fd0b10809d7749dbdb3a44488407ca03c0f` |

| Purpose | OwedBook | Account & Billing |
|---|---|---|
| Verified main, the diff base | `ebb8c6b194b3634dab95f8b4995bab2435bc5dca` | `c7d0314a4e2318477a65310a02189b8ced2e2513` |
| Product commit inside the candidate | `513c9bb6ab1ee139335ca6df96dc3955153a7851` | `3665efa7691b57ae1d7c321496f42bb312eadad3` |
| Revision on alpha today, read by the QA Lead from alpha's build information, for B-5 | `ef4cebccae68499bee7d4a53b230e31474a17f52` | `6dd3de737acacff9685c0c2027246bf396f10c1d` |

## 2. Hard limits

- **Local only.** No call to shared DEV, SCRATCH, alpha, any hosted sign-in project, or any payment provider. No Stripe command in this track. The QA sandbox setup is a separate job under its own prompts.
- **No real email.** Mail goes to a local mail viewer. The dedicated invitation path runs against a local capturing sender you build, with a dummy key.
- **No real environment file.** Do not open, read, hash, copy or link either product `.env.local`. Stat only. Write your own environment files in your workspace with local values.
- **No Git mutation.** Read-only Git commands only: `rev-parse`, `status`, `log`, `diff`, `show`, `cat-file`, `ls-files`, `archive`. No fetch.
- **No product file edited, and no repair.** Build from plain exports made with `git archive` by full SHA, with your own dependency install.
- **The Director's walk stack is not yours.** Nothing named `walk-…`, nothing in `~/NEXTJS/CYBER_PHARMA/WALK_STACK/`, no `@walk.test` data, no port from 5700 to 5799.
- **No secret in any artifact.** Mask addresses and links in Part D evidence. Identifiers by last six characters.
- **A simulated path is never recorded as a real external journey.** D-1 is "unchanged fallback" and does not close APP-001. D-2 to D-9 prove the dedicated path against a captured sender, not delivery to a real inbox.

## 3. Where things live

| What | Where |
|---|---|
| QAM records and the return package | `agent_docs/ACTIONS/CUSTOMER_FEEDBACK_RWO_01/QAM/` in the Account & Billing checkout. Use it if it exists; create it if it does not. Untracked. You never stage it |
| Heavy working files: exports, installs, builds, containers' data, raw logs | `~/NEXTJS/CYBER_PHARMA/QA_Q2_TRACK_1/`, mode 700 |
| Containers | names begin `qa-` |
| Ports | 5600 to 5699 only, bound to 127.0.0.1 |
| People | addresses end `@qa.test`; each app's mail guard allows `@qa.test` only |
| Pharmacies | names begin "QA" |
| Server clocks | UTC |

Checks that change sign-in settings (D-4, E-7, E-8, E-9) run on a second, separate `qa-` sign-in service, so the main stack keeps default settings throughout.

The QAM folder holds at least: `QAM_STATE.md`, the three documents from section 0, `QAM_EXECUTION_REPORT.md`, `AC_EVIDENCE_MATRIX.md`, `FINDINGS.md`, `evidence/`, `HANDOFFS/`.

## 4. Entry check — first, before any test

Do all of it in one pass. Do not report item by item.

1. Both branch heads equal section 1. Product trees clean. Account & Billing shows 11 untracked ZIPs.
2. The other six SHAs in section 1 resolve locally.
3. The three documents are present.
4. Container runtime works: you can start and remove a `qa-` container.
5. The tools for a local database, sign-in service, API layer and mail viewer are available.
6. `scripts/db-bootstrap-baseline.sql` exists in the OwedBook candidate.
7. Node and package manager versions fit both apps; the package registry is reachable.
8. Three browser engines install and launch.
9. Enough free ports in 5600 to 5699. Enough disk.
10. The QAM folder and the workspace are writable; you can build a ZIP with an index.
11. Stat of both real `.env.local` files recorded: size and modified time only.

**If everything is ready:** write one line in `QAM_STATE.md` and go straight into section 5. Do not wait for anyone.

**If anything is missing:** tell the Director at once, in one message, listing every missing item, which checks each one blocks, and exactly what would fix it. Then keep going with every part that is not affected. Do not sit idle.

## 5. Order of work

**Step 0 — identity.** Export both candidates. Produce a content manifest for each: every path with its SHA-256, plus one fingerprint of the manifest.

**Step 1 — Part A.** A-1 to A-7. Counts come from your run. The Engineer's figures, 569 and 635 tests, are claims for comparison only.

**Step 2 — Part B.** Build the stack from the baseline script plus migrations. Then EN-13: the sign-up trigger `on_auth_user_created` is listed, enabled, and its function body matches migration 0049. If EN-13 fails, Part E is BLOCKED and everything else continues. Then B-1 to B-5.

B-5, four builds, each from a plain export:

| Build | OwedBook | Account & Billing | Database |
|---|---|---|---|
| Repaired | candidate | candidate | through 0074 |
| Certified main | `ebb8c6b1…` | `c7d0314a…` | through 0074 |
| Alpha revision | `ef4cebcc…` | `6dd3de73…` | through 0074 |
| Repaired on old database | candidate | candidate | stopped at 0071 |

Expected for the last row: the repaired Account & Billing refuses add-pharmacy at the first step. Pages that need the payment provider will fail without one. Say exactly what each shows. Do not supply provider settings to make them pass.

**Step 3 — Parts C, D, E, F**, in that order, including E-3 as rewritten and E-7 to E-11. E-6 and E-7 to E-9 are recordings: write down exactly what you see. If E-8 shows the first person gaining the pharmacy, put it at the top of your report as a candidate High finding, and carry on.

**Step 4 — Part G.** Regression.

**F-9.** If you cannot run a real screen reader, do the accessible-tree and keyboard parts and mark the screen reader part NOT RUN with the reason.

No human check is needed from the Director in this track. Do not ask for one.

## 6. Result words

One per check ID: **PASS**, **FAIL**, **BLOCKED** (name the blocker), **NOT RUN** (give the reason), **RECORDED** (for the checks defined as observations), **ADJUDICATE** (you saw something the plan's expected result does not settle). Never PASS on the Engineer's evidence.

If a helper of yours breaks, fix the helper, keep the failed attempt, and continue. Never weaken an assertion or add a hidden retry.

## 7. Stops

Only these stop work, and each stops only the checks it affects unless it says otherwise.

| Stop | In this run |
|---|---|
| STOP-IDENTITY | A candidate branch head differs from section 1, or a product file changed under you. **Stops the whole run** |
| STOP-ENV | A needed local tool or service cannot be made to work. Affected checks only. If an alpha or main SHA does not resolve, only that B-5 row is BLOCKED |
| STOP-AUTHORITY | A step would reach a host other than 127.0.0.1, a package registry or a browser-engine download; or would need a real environment file; or a Git mutation. Do not take the step. Affected checks only |
| STOP-PRIVACY | A real credential or live link is about to be saved; or a payment account identifier ending `Dyu3RR` appears. Do not save it. Report at once |
| STOP-INSTRUMENT, STOP-EVIDENCE | As the playbook defines them |
| STOP-CONTRACT, STOP-AUTH | Not expected. If one arises, mark the check ADJUDICATE or BLOCKED and continue |

Record each stop with its ID, time, affected checks and what would resolve it. Whatever happens, return a package.

## 8. What to return

One package, automatically, when the run ends:

`QAM/HANDOFFS/CUSTOMER_FEEDBACK_RWO_01_Q2_TRACK1_REVIEW_a01.zip`

Put a byte-identical copy in `~/Downloads/`. Give the Director the absolute path, member count, SHA-256, and the decision requested: "QA Lead adjudication of Q2 Track 1".

It contains `REVIEW_START_HERE.md`, `FILE_INDEX.json`, and:

1. `QAM_STATE.md` and `QAM_EXECUTION_REPORT.md`: start and end times, identities, totals, and one line per check ID from A-1 to G-4 plus EN-13. Any candidate High finding at the very top.
2. `AC_EVIDENCE_MATRIX.md`, using the mapping in plan section 13.
3. The two content manifests.
4. Suite, typecheck, lint, build and scan outputs with exit codes and counts.
5. The path-by-path diff against each verified main, and the three function-body diffs.
6. Migration record: ledger, rollback proofs, stored-row counts and checksums before and after.
7. Tenancy and field matrices per viewer for Part C.
8. The four B-5 results.
9. Part D rows and captured emails as text, addresses and links masked.
10. E-3 and E-11 results; recordings for E-6 to E-10.
11. Browser evidence, the timezone matrix, accessibility notes.
12. Regression results.
13. `FINDINGS.md`: each `T1-F-nn` with what, where, how to reproduce, suggested severity. No code fixes.
14. Effects record: containers, ports, accounts and pharmacies created; settings changed and restored; hosts contacted; the two `.env.local` stats before and after.
15. Helper corrections, stops, deviations and remaining untested areas.

Exclude environment files, auth state, browser profiles, dependencies, builds and raw unreviewed logs. Scan the package for secrets before you hash it.

Leave the stack running after you report. The QA Lead may ask for a re-read of a row.

## 9. Not in this track

Track 2 (T2-1 to T2-8), any SCRATCH migration, the QA sandbox apply stage, the real-inbox session, the Director's walkthrough, deployment, any Gate D step, and any repair. None is released.

---

## Glossary

- **Baseline** — the script that creates the database objects that existed before the numbered migrations, including the sign-up trigger.
- **Candidate** — the two bound commits under test.
- **Captured sender** — a local stand-in that receives what the app would have sent to the mail service.
- **Content manifest** — every file path with its fingerprint.
- **Export** — a plain copy of a repository at one commit, made with `git archive`.
- **Ledger** — the database's own list of applied migrations.
- **QAM folder** — the QA records folder for this work order inside the repository.
- **Recording** — a check whose result is a description, with no pass or fail.
- **Walk stack** — the separate local stack built for the Director's walkthrough.
