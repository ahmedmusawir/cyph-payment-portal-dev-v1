# QA Executor — Q4 verification of Rework 01 — `CUSTOMER_FEEDBACK_RWO_01`

**From:** the QA Lead, released by the Director · **To:** the QA Executor · **Date:** 3 December 2026

The Director pointing you at this file releases this verification and nothing else. It follows `QAM_PLAYBOOK.md` sections 10, 11 and 13. A product failure is a finding, never a stop. Run to the end and return one package.

## 0. Before you start

The Engineer's return must exist at `~/Downloads/CUSTOMER_FEEDBACK_RWO_01_REWORK_01_RETURN.md`. If it does not, tell the Director once and wait. Read it as a set of claims.

Copy this file and the Engineer's return into the QAM folder and record their SHA-256 in `QAM_STATE.md`.

## 1. What is under test

The repairs are **uncommitted** in the working trees. The Director commits after your verification. So the candidate is identified by content.

| Repository | Checkout | Branch | Head, must be unchanged |
|---|---|---|---|
| OwedBook | `~/NEXTJS/CYBER_PHARMA/cyph-v1-dev` | `qa/customer-feedback-01` | `f2d1b4c3bc2f179045e11598d5d195a5f0202402` |
| Account & Billing | `~/NEXTJS/CYBER_PHARMA/cyph-payment-portal-dev-v1` | `qa/customer-feedback-01` | `5d4c4fd0b10809d7749dbdb3a44488407ca03c0f` |

Use the content-manifest method from the `ABM007_FINAL` retest:

1. For each repository, make an isolated copy of the working tree: every tracked file as it stands on disk, plus every new file the Engineer's return declares. Nothing else.
2. Produce a content manifest for each copy: every path with its SHA-256, plus one fingerprint of the manifest.
3. Build and serve only from those copies, with your own dependency install.
4. Supply a read-only check script the Director can run after he commits, to prove each commit matches its manifest.

## 2. Limits

Unchanged from the Track 1 kickoff: local only; no payment provider; no real email; no real `.env.local` opened; read-only Git only; no product file edited; no repair; nothing of the walk stack touched; no secret in any artifact.

- OwedBook on `http://localhost:3100`. Account & Billing on `http://localhost:3101`. Services on 5600 to 5699. Never 3000 or 3001.
- **Both apps run as production builds in this verification.** Development mode is used only where V-5 says so.
- Keep every a01 and a02 record as it is. This verification adds beside them.

## 3. Entry check, one pass

1. Both heads equal section 1.
2. `git status --short` in each checkout shows changes only at the paths the Engineer's return declares, plus your own untracked QAM folder and, in Account & Billing, the same 11 untracked ZIPs. Any other changed product path is STOP-IDENTITY for that repository.
3. Each changed file's SHA-256 equals the value in the Engineer's return.
4. Ports 3100 and 3101 are free. Your `qa-` services are healthy.
5. After the builds: one real email-link sign-in completes on each app at the addresses above. If it does not, tell the Director at once with the reason, and continue with every check that does not need sign-in.

If all is ready, go straight on. Do not wait for anyone.

## 4. Checks

| ID | Check | Expected |
|---|---|---|
| V-1 | Production build of both apps from your isolated copies, own install | Both exit 0 |
| V-2 | Both suites, typecheck and lint | All pass. Counts from this run. No test removed or weakened against the bound candidate: compare the test file list and test counts |
| V-3 | Your own scan of every route file in both apps for exports that are not handlers or route settings | None |
| V-4 | Diff of the working trees against the bound heads | Only the declared paths. `cleanName` moved, with its body unchanged. No change to the sign-in link shape, an email template, the confirmation flow or a migration |
| V-5 | **Sign-in secrets in logs.** Send every server's output through a sink that counts lines carrying a confirmation query and stores no secret. Prove the sink first with a planted synthetic line and a clean control. Then run, per app: email-link sign-in; hosted invitation accept; dedicated invitation accept; a replaced link; a reused link. Do it in production mode for both apps, and in development mode for each app the Engineer's return says is covered | Production mode: zero lines, both apps. This is PASS or FAIL. Development mode: zero lines where the return claims coverage. Where it claims none, RECORDED with the count |
| V-6 | Your own search of both apps' source for any code that logs a request address, query string, link or token in the sign-in and invitation paths | None, or each one listed |
| V-7 | A-3, A-5 and A-6 again, on the complete production output of both apps | Pass |
| V-8 | B-5, "Repaired" row, with OwedBook as a production build | Loads and reads sensibly, signed in |
| V-9 | Profile name route on the production build: E-1 as far as one renamed person across header, people list and audit; E-4; E-5 | As the plan expects |
| V-10 | Affected sign-in checks on production builds, three engines: D-3, D-4, D-5, F-6, G-1, G-2; and E-3 for direct sign-up and invited first sign-in | As the plan expects. For G-1, get a clean result for the WebKit password case on both apps: a02 had an instrument error there. If it fails again, say whether a person at the keyboard would meet it |
| V-11 | D-9 again: all logs from V-5 and V-10 | No address, token or link |

Result words as in the kickoff: PASS, FAIL, BLOCKED, NOT RUN, RECORDED, ADJUDICATE.

**Not in this verification:** the other Track 1 checks that ran in development mode. They are re-proven on production builds in the final retest, after the Director's walkthrough. E-8, A-7, G-3, W-D1 and all of Track 2 stay as they are.

## 5. Stops

The eight stop types, as in the kickoff. Each stops only the checks it affects, except STOP-IDENTITY on a candidate. Whatever happens, return a package.

## 6. Return

`QAM/HANDOFFS/CUSTOMER_FEEDBACK_RWO_01_Q4_RW01_REVIEW_a01.zip`, with a byte-identical copy in `~/Downloads/`. Give the Director the absolute path, member count, SHA-256 and the decision requested: "QA Lead confirmation of Rework 01".

It contains `REVIEW_START_HERE.md`, `FILE_INDEX.json`, and:

1. `QAM_STATE.md` and a Q4 section in `QAM_EXECUTION_REPORT.md`: times, identities, one line per check V-1 to V-11, totals. Any failure at the very top.
2. The two content manifests, their fingerprints, and the read-only match check script with one line on how to run it.
3. Build, suite, typecheck, lint and scan outputs with exit codes and counts.
4. The diff against the bound heads, and your comparison with the Engineer's declared paths and hashes.
5. V-5: the sink's self-test, then counts per app, per mode, per journey. Counts only.
6. Browser evidence for V-8 to V-10, by engine.
7. `FINDINGS.md`: T1-F-01 and T1-F-02 each marked "repair holds" or "repair does not hold", with the evidence. Any new finding as `T1-F-nn`. No code fixes.
8. Effects record, helper corrections, stops, and anything left untested.

Leave your stack running.

---

## Glossary

- **Bound head** — the committed candidate each checkout must still sit on.
- **Confirmation query** — the part of a sign-in link's address that carries its one-time secret.
- **Content manifest** — every file path with its fingerprint, used to identify uncommitted work exactly.
- **Match check** — a read-only script that proves a later commit holds the same files that were tested.
- **Sink** — a helper that receives server output, counts what it is asked to count, and stores nothing secret.
