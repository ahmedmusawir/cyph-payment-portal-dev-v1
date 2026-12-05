# Q4 verification of Rework 01

**V-11 FAIL.** Development handoff request logs still carry query fields. The requested handoff observation is also recorded separately as counts.

**Decision requested:** QA Lead confirmation of Rework 01, through the Director.

**Results:** 1 FAIL, 10 PASS. T1-F-01 repair holds on both builders. T1-F-02 repair holds for confirmation console request logging on both apps. The development trace and handoff request-log measurements remain separate observations.

Start: 2026-12-03T18:12:16+06:00. End: 2026-12-03T18:25:28+06:00. Q4 used independent content-bound QA copies and QA-owned package installs. Two QA-owned a02 listeners initially held the app ports and were replaced. The walkthrough stack and Engineer workspace were outside the run.

## Verification matrix

| Check | Result | Evidence |
|---|---|---|
| V-1 | PASS | Both repaired copies built under both commands. The two bound OwedBook controls distinguish the builders. The stack serves the repaired npm-run output. |
| V-2 | PASS | OwedBook 70 suites and 569 tests. Account & Billing 42 suites and 635 tests. Both typechecks and lints exit 0. Test inventories match each freshly run bound control. The sole test-file edit changes imports only. |
| V-3 | PASS | AST scan of all 20 OwedBook and 27 Account & Billing route modules found zero unexpected runtime exports. |
| V-4 | PASS | Worktree path and declared SHA-256 checks passed at entry and close. The moved NAME_MAX and cleanName block is byte-identical. No change to sign-in link code, email templates, confirmation flow or migrations. |
| V-5 | PASS | Confirmation request log lines: production 0, development 0. Dev Mailpit sign-ins 2/2 and OwedBook invitation acceptances 2/2. Extras are recorded below. |
| V-6 | PASS | Independent scoped source review found no application logger directly sending a sign-in URL, query value, link or token to the console. Error-object diagnostics in both get-user-role modules are separately listed. Framework request logging is measured under V-5/V-11. |
| V-7 | PASS | Both default builds and all static checks passed. Browser scans caught all three planted violations. First-party server, static and standalone outputs passed the credential-pattern scan. The synthetic public anonymous JWT was recognized separately. |
| V-8 | PASS | On production, the signed-in OwedBook Owner loaded My Stores and the Account & Billing Owner loaded Your account. |
| V-9 | PASS | Production saved and displayed the same renamed person across profile/header, people and audit. A single local Auth failure left the header stale with a warning; retry updated it. Refusal matrix was 422, 401, 403. |
| V-10 | PASS | Production app-engine results: password and logout 6/6; Mailpit/F-6 6/6; reused link 6/6; both replacement orders 12/12; handoff 6/6. OwedBook invitations accepted 6/6, declined 3/3, revoked and denied 3/3. Short-expiry control and direct signup recorded. |
| V-11 | FAIL | Whole app log scope: 0 address-shaped lines, 0 JWT-shaped lines and 4 lines with sensitive-shaped query fields. The counted query lines are development handoff request lines. The sink retains counts only. |

## Builder comparison and serving

| Tree | `npm run build` | `next build --webpack` |
|---|---:|---:|
| OwedBook repaired | 0 | 0 |
| Account & Billing repaired | 0 | 0 |
| OwedBook bound f2d1b4c3 | 0 | 1 |

a01 used `next build --webpack` because the QA-controlled local font fixture was wired for that build path and the comparison builds used the same instrument. a01 did not establish the Dockerfile-default result. Q4 ran the repository's `npm run build` directly, as the Dockerfile does. The local Google font mock map was made explicit for Turbopack, with no app source edit and no external font fetch. Both production QA servers use `next start` against the `npm run build` output. The deployment container entry point was not separately run.

The bound OwedBook commit reproducibly fails webpack with TS2344 for the `cleanName` route export and passes the repository's default build. The repaired copy passes both. OwedBook lint returned 38 warnings and Account & Billing 28, with zero errors. The first suite attempt inherited runtime settings and failed. Clean suite environments produced the independently verified green counts.

## Source, identity and document binding

Both heads stayed on `qa/customer-feedback-01`. Account & Billing retained the original 11 untracked QA ZIPs. The original a01/a02 archives were hash-verified. The uncommitted source changes still match the tested fingerprints. The tracked symlink in Account & Billing was copied as a symlink. The manifest hashes its link text, as Git stores it.

| Repository | Bound head | Manifest paths | Manifest SHA-256 |
|---|---|---:|---|
| owedbook | `f2d1b4c3bc2f179045e11598d5d195a5f0202402` | 3425 | `36cf15b137e4445c619e480f27d56e248d57d78f87a575bfba7347261a00754d` |
| billing | `5d4c4fd0b10809d7749dbdb3a44488407ca03c0f` | 12847 | `bff318f99c2cd666bb065ea3a95123d2c34043a0bce6629129996509e368e3c2` |

Input document SHA-256 values:

- `QA_EXECUTOR_PROMPT_Q4_REWORK_01_VERIFY_CUSTOMER_FEEDBACK_RWO_01_2026-12-03.md` — `732d1a986f99735a796f123ca4308915a7b20d837d18c1a274cd93eb76c40eb0`
- `CUSTOMER_FEEDBACK_RWO_01_REWORK_01_RETURN.md` — `db4b083e690f273b571d410b240cb3059edbbff2a58cf7cf9ed62e735ca237ab`

The exempt response file `agent_docs/RESPONSES/response_2026-12-03_180600_cf-rwo01-rework-01-return.md` has SHA-256 `db4b083e690f273b571d410b240cb3059edbbff2a58cf7cf9ed62e735ca237ab` in **each** checkout. Both match the Downloads Engineer return byte-for-byte.

Read-only post-commit check: `python3 match-commit.py REPO evidence/APP-content-manifest.json COMMIT`. Run once for each repository using `owedbook` and `billing`. The current bound heads are negative controls with exactly the declared uncommitted content differences.

## V-5 log and trace counts

Both production apps produced **0** console lines carrying a confirmation query in total. Per-mode, per-app and per-journey counters are included. The planted sink control counted one confirmation and one handoff callback. The clean control counted zero sensitive query lines.

| Repaired app, dev mode | Console confirmation query lines | Trace confirmation query occurrences, RECORDED | Handoff authorize query lines, RECORDED | Handoff callback query lines, RECORDED |
|---|---:|---:|---:|---:|
| owedbook | 0 | 4 | 1 | 1 |
| billing | 0 | 24 | 1 | 1 |

| Historical lane | QA development folder | Existing trace confirmation query occurrences, RECORDED |
|---|---|---:|
| a01 | `owedbook` | 0 |
| a01 | `billing` | Trace absent |
| a02 | `a02/owedbook` | 4 |
| a02 | `a02/owedbook-alpha` | 0 |
| a02 | `a02/owedbook-main` | 0 |
| a02 | `a02/billing` | Trace absent |

Existing a01 and a02 trace files were read only for counts. New Q4 trace files are private and were excluded from the archive. No trace was removed. Account & Billing has no invitation-management endpoint. The hosted and dedicated invitation acceptances occur in OwedBook. Both apps' confirmation endpoints were exercised by real local email links, replaced links, and reused links.

## Production regression limits and effects

- Mailpit delivered each real local sign-in message using the approved confirmation link shape. The dedicated invitation sender was a loopback capture fixture. Its recorded evidence contains outcomes only. The separate auth lane supplied the two-second expiry control and was restored. No real inbox, payment provider or hosted service was contacted.
- Three production browser engines completed the named matrices. Both WebKit password sign-ins and logouts passed through normal UI controls. Revoked invitations granted zero memberships. The production profile failure was a one-shot local Auth response, introduced outside product source.
- The link replacement and expiration checks use ordinary QA-owned identities. Short-expiry controls verify the local auth service, alongside production browser replacement and recovery results.
- Loopback QA containers at close: qa-q2-track1-auth, qa-q2-track1-auth2, qa-q2-track1-api-old, qa-q2-track1-api, qa-q2-track1-mail, qa-q2-track1-db. The QA template listener is internal to the QA namespace at 5637. Captured sender port 5627 is closed. Repaired production servers remain on 3100 and 3101. Auth uses local QA GoTrue, Mailpit and the existing REST lane.
- The real OwedBook .env.local remained 2782 | 2026-11-20 09:39:50.686494145 +0600. Account & Billing remained 2130 | 2026-11-20 09:39:50.756806564 +0600. Stat only. No Git mutation, product repair, deployment, walk action, payment action or unrelated retest.
- The local template server's first HTTP applet was unavailable. Recovered using the installed loopback TCP applet. The first exact copy attempt encountered a tracked symlink and was preserved. Initial font, runtime-environment and launcher errors were corrected in QA tooling only. Initial outcomes are recorded separately from final builder and suite results.
