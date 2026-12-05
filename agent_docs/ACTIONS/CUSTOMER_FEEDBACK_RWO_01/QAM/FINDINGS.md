# Findings

## T1-F-01 — Candidate High — OwedBook production build rejects profile route export

**What:** Next.js production route validation rejects `cleanName`, a named export of the profile name route. Build exits 1 with TS2344. This blocks the repaired OwedBook production artifact.

**Where:** OwedBook candidate `f2d1b4c3bc2f179045e11598d5d195a5f0202402`, `src/app/api/profile/name/route.ts` and generated `.next/types/app/api/profile/name/route.ts`.

**Reproduce:** In its QA export with locked dependencies and the local font fixture, run `next build --webpack`. The build compiles, then reports `Property 'cleanName' is incompatible with index signature`.

**Scope:** Reproduced in the QA build only. Certified main, local alpha reference and the Account & Billing candidate completed their builds. The source was preserved for QA Lead disposition.

## Environment blockers

The fixed origin contract and hosted-bound integration inputs are execution blockers, tracked in the report. No exploit or takeover finding is asserted.

## QA Lead dispositions at Gate Q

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

## 5. Rulings on the open items

| ID | Item | Ruling | Holds the release? |
|---|---|---|---|
| GD-1 | **OwedBook's Login page has no visible way to Subscribe** | **Follow-up, usability.** A new visitor who lands on Login cannot find registration. Not one of the customer's reported items, and not shown to be caused by this release. It is a product decision: what Login should offer someone with no account. Raise it with the customer tester's next feedback round | No |
| GD-2 | **The hosting platform's request log shows a query string on sign-in confirmation requests.** Whether the whole secret is kept is unverified | **Follow-up, Medium. OPEN. Open risk R-1 is now partly confirmed.** The link's shape is older than this release; this release did not create or worsen it. The secret works once and is spent when the person presses Sign in. The exposure is a link that is opened but not yet confirmed, or never used, read from the log by someone with log access before it expires. **Director's decision, 5 December:** accepted for alpha with test data only. GD-2 stays open. Production will run on a different hosting platform. Before any real customer data is used, it must be verified that the sign-in code is absent from that platform's request logs and from any logging system connected to it | No, for alpha with test data. **Yes, before any real customer data** |
| GD-3 | **The unpaid-add check stopped at the quote, before payment started** | **Follow-up, Low.** The journey was not exercised as planned, so finding T1-F-04 (how the audit log shows an add still waiting on payment) stays unjudged. Run it in the next alpha session: start an add, reach the payment page, leave | No |
| GD-4 | **OwedBook's Billing notice while a removal is pending: unverified** | **Follow-up, Low.** Proven on a production build at Gate Q from a database-level state. Not seen on alpha. Look at it in the next alpha session while a removal is scheduled | No |
| GD-5 | **Billing configuration** | **CLOSED by behavior.** A real payment completed, the events were accepted, the invoice matched in the provider, and the portal round trip passed. Together those exercise the key, the webhook secret, the account, the price and the portal configuration. A direct, setting-by-setting inspection was not made; none is required for this release | No |
| GD-6 | **The customer tester's existing pharmacy has no details** | **Not a QA ruling.** A separate Director decision, as stated. The support correction procedure exists and was not run | No |
| GD-7 | **Review-screen price on a new registration** | **CLOSED.** Director-observed in session 1: $99 due now and $99 a month for one pharmacy. With the portal showing $148 a month for two, both price tiers are seen as the server sets them. This also closes the price check carried from the previous module's Gate D list | No |

**Closed by the Director's reads**

| Item | Read | Result |
|---|---|---|
| T1-F-05, long sign-up name | DEV public sign-up is off | **Closed for alpha.** Not reachable from outside |
| E-8, email-change takeover question | Secure email change is on | **Closed.** A change needs confirmation, which is the behavior QA saw locally |

**Still open from Gate Q, unchanged:** T1-F-03, T1-F-04, W-D1, R-2, L-1, N-1, P-1, P-3.
