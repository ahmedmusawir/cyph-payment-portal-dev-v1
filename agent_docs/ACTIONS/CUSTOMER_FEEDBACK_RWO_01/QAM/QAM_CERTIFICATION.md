# Gate Q Certification — `CUSTOMER_FEEDBACK_RWO_01`

**Issued by:** the QA Lead · **To:** the Director · **Date:** 4 December 2026 (Asia/Dhaka)

## Verdict: PASS WITH KNOWN RISK

For this exact candidate, on pushed branch `qa/customer-feedback-01`:

| Repository | Commit |
|---|---|
| OwedBook `cyph-v1-dev` | `2c1ee17bacd5b8adb130997b50bf54288190acae` |
| Account & Billing `cyph-payment-portal-dev-v1` | `fabfaea11d73a418d010aa19c555dca3fd7677c4` |

Each commit was proven by the QA Executor to hold exactly the files she tested: nothing missing, extra or changed.

**The known risk, in one sentence:** no payment journey has run against the payment provider on this candidate; by the Director's ruling of 4 December those journeys are carried, in writing, to Gate D on alpha.

This certificate covers the product as built and tested locally. It does not certify a deployment.

---

## 1. What was tested

| Run | By | On | Result |
|---|---|---|---|
| Q2 Track 1, first pass and resumed pass | QA Executor | Earlier candidate `f2d1b4c3…` / `5d4c4fd0…` | 2 findings; 35 checks first blocked by the QA Lead's port instruction, then run |
| Rework 01 | Engineer, under the Director's exception | Working tree, then committed | T1-F-01 and T1-F-02 repaired |
| Q4 verification of Rework 01 | QA Executor | Content identical to this candidate | 10 of 11 pass; 1 new low observation |
| Q4 production re-proof of Track 1 | QA Executor | This candidate, both apps as production builds | 16 pass, 4 recorded, 3 adjudicated below |
| Director walkthrough | Director with the Architect | This candidate, both apps as production builds, separate walk stack | All Director checks passed; 2 items left to QA evidence |

Engineer's own evidence was read as claims throughout. Counts in this certificate come from QA's runs: OwedBook 569 of 569 tests, Account & Billing 635 of 635; both typechecks and lints clean; both apps build with the repository's build command and with the stricter build.

**Evidence carried from the earlier candidate.** The only product differences between the two candidates are one helper moved to its own file and one logging setting in each app. No migration changed. Database-level results from the earlier candidate therefore stand: the three migrations, the tenancy and field matrices, the profile guard, the sign-up trigger.

## 2. Customer items

| Customer item | State at Gate Q |
|---|---|
| APP-001, invitation email names the pharmacy, role and inviter | **Built and proven locally** against a captured sender, production build, all four inviter cases. **Stays open** until a real invitation arrives from alpha in a real inbox and is accepted. A generic sign-in email on alpha keeps it open |
| APP-002, audit log attribution and duplicate rows | **Proven** at database level and on screen for Owner and Store admin. Closes on alpha once migration 0072 is on DEV |
| APP-003, dates and times | **Proven**: same instant shown correctly in three time zones; Director confirmed the scheduled removal date against the audit log |
| UX-001, "Finish signing in" | **Proven** in three browser engines on both apps, and by the Director |
| Usability items 1 to 12 | **Proven** for every item that needs no payment. Items that show only inside a paid journey are at Gate D |

## 3. The Director walkthrough, reconciled

Recorded as Director-observed, from the Architect's report of 4 December. Every check the Director made agrees with the QA Executor's result for the same behavior. No disagreement was found.

The two items the walkthrough left open are closed by independent QA evidence:

| Item | Closing evidence |
|---|---|
| Cross-app sign-in handoff | Q4 verification, check V-10: handoff completed 6 of 6, both directions, three browser engines, production builds |
| Account & Billing confirmation-page title | Reads "Finish signing in · Account & Billing · Pharmacy Books" on the production build; title pattern confirmed 12 of 12 on this candidate in the production re-proof, check F-8 |

The generic sign-in email the Director saw for a local invitation is expected. The walk stack runs with the dedicated invitation email switched off. It says nothing about alpha.

## 4. Findings

| ID | What | Severity | Disposition |
|---|---|---|---|
| T1-F-01 | A route file exported a helper; the stricter build failed | Medium | **Closed.** Repaired and verified |
| T1-F-02 | Development server printed the sign-in link's secret in its request log | Medium | **Closed for the request log.** Zero in production and development |
| T1-F-03 | Development server prints the cross-app handoff address with its one-time code | Low | **Follow-up.** Development mode only; production prints nothing; the code works once, for one app. Close with one more pattern in the same setting at the next change to that file |
| T1-F-04 | An add-pharmacy still waiting on payment is not listed in the default audit view until it finishes | Low | **Follow-up.** Judged on a real unpaid add at Gate D |
| T1-F-05 | A 5,000-character name from a direct sign-up overflows the People list | Low | **Follow-up.** Director reports public sign-up is off on DEV, so it cannot be reached from outside. Confirm the setting at Gate D |
| W-D1 | Saving pharmacy details judges a quote's expiry by real time; the quote is made on the account's billing clock | Low in production | **Follow-up, with a testing rule.** No effect without a simulated clock. Paid-add journeys at Gate D run on an account with no simulated clock |
| R-1 | The hosting platform's own request log may record the sign-in link address | Open risk | **Gate D must-read.** Not introduced by this release. If recorded, the Director decides: accept for alpha, or schedule a change to the link's shape |
| R-2 | Development trace file keeps request addresses | Low | **Follow-up.** Development machines only. QA's own trace files were deleted |
| E-8 | Email-change takeover question | Unproven | **Gate D must-read** of the DEV setting for email change and its confirmation. Local evidence: a change stays pending until confirmed |
| L-1 | An Owner whose only pharmacy is removed cannot open the audit log | Low | **Follow-up.** Accepted for alpha as a limitation |
| N-1 | The default build does not enforce the route-export rule | Process | **Follow-up.** Engineering adds the route-export scan to its own checks |
| P-1 | Old audit rows show a renamed person's new name | Accepted by the Director, 3 December | Known limitation |
| P-3 | Add-pharmacy payment events are not sorted by environment | Open by the Director's ruling, 3 December | Follow-up after this release |

No finding of High severity is open. No accepted requirement was made optional.

## 5. Checks not proven at Gate Q, and where each goes

| Check | Why not | Goes to |
|---|---|---|
| Payment journeys T2-1 to T2-8 | Need the payment provider | **Gate D, on alpha, throwaway account** |
| A-7, G-3 | Their harnesses need SCRATCH and the provider | Gate D, as far as alpha allows; otherwise a later QA module |
| E-3, Owner registration to an existing account | The account is created after payment | Gate D |
| B-5, repaired Account & Billing on a database stopped at 0071 | The refusal sits behind a provider read | Controlled by deploy order: migrations before the apps. Stated in the Gate D plan |
| Paid parts of C-3 and C-5 | Need real paid add, removal and re-add | Gate D |
| F-9, real screen reader | None on the test machine | Known limit. Labels, roles and keyboard reach were checked |
| F-5, first paint on date screens other than the audit log | Fixtures had no dates there | Director observation at Gate D |
| Real invitation email in a real inbox | Local stacks send no real mail | **Gate D, controlled invitation step** |

## 6. What this certificate does not say

- That anything is deployed.
- That migrations 0072 to 0074 are on DEV.
- That a pharmacy can be bought, added, removed or re-added through the payment provider on this candidate.
- That the dedicated invitation email is switched on or delivered from alpha.
- That alpha's settings match what this release needs.

Those are Gate D claims.

## 7. Conditions before merge and deploy

1. The QA Executor's cleanup, accepted by the QA Lead.
2. The Director's commit of the QA records.
3. Only this certified `qa/customer-feedback-01` merges to `main`. After the merge, a read-only match check shows each `main` commit holds the certified files.
4. The Gate D plan, approved by the Director, with: the DEV apply of 0072 to 0074 before either app is deployed; the alpha settings this release needs; the read-only smoke checks; the controlled real-inbox invitation step; the payment journeys on a throwaway account; and the must-reads in section 4.
5. The Director retains execution authority for every one of these.

## 8. The QA Lead's own errors in this campaign

Recorded in the QA campaign journal. In short: a kickoff with wrong ports that blocked 35 checks; a repair prompt drafted before Q2 was complete, withdrawn when the Director caught it; a statement that the first candidate could not be deployed, which was wrong; and two stale conditions in a sandbox prompt.

---

## Glossary

- **Candidate** — the two commits this certificate names.
- **Follow-up** — an open item accepted for now and recorded for a later module or gate.
- **Gate D** — verification of the deployed release on alpha. Separate from this certificate.
- **Gate Q** — the QA Lead's verdict on the product as built and tested before deployment.
- **Handoff** — the step that moves a signed-in person from one app to the other.
- **Must-read** — a setting or log only the Director can look at, which he reads and reports at Gate D.
- **Production build** — the app compiled as it is deployed.
- **Walk stack** — the separate local stack built for the Director's walkthrough.
