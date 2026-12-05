# Gate D Verdict — `CUSTOMER_FEEDBACK_RWO_01`

**Issued by:** the QA Lead · **To:** the Director · **Date:** 5 December 2026 (Asia/Dhaka)
**Revision 2.** It replaces the first issue of the same day, which was not yet installed in any record. Changes are listed in section 9.

## Verdict: PASS WITH FOLLOW-UP

The certified release is running on alpha, and the customer's reported issues are fixed there. Four follow-up items are open. None is a defect that holds this release. One of them, the hosting platform's request log, is accepted by the Director for alpha with test data only and must be closed before any real customer data.

---

## 1. What is running on alpha

Read by the QA Lead from each app's public build-information page on 5 December, a plain read with no sign-in.

| App | Reports | Certified at Gate Q |
|---|---|---|
| OwedBook | revision `2c1ee17bacd5b8adb130997b50bf54288190acae`, invitation transport `dedicated` | `2c1ee17bacd5b8adb130997b50bf54288190acae` |
| Account & Billing | revision `fabfaea11d73a418d010aa19c555dca3fd7677c4` | `fabfaea11d73a418d010aa19c555dca3fd7677c4` |

Both match. The dedicated invitation email is switched on.

## 2. Basis of this verdict

- The two build-information reads above, made by the QA Lead.
- The Director's Gate D results from two alpha sessions, as reported on 5 December. Recorded as Director-observed.
- The Gate Q certificate of 4 December and its Amendment 01.

**Not seen by the QA Lead:** the DEV apply receipts, and the session-by-session Gate D sheet. The migrations are shown to be in effect by behavior: a paid added pharmacy kept its details (needs 0073), a saved display name persisted (needs 0074), and the role-scoped audit views showed correctly (0072). The receipts and the sheet are required in the records before the closeout commit, section 6.

## 3. Customer items

| Item | Gate D result |
|---|---|
| APP-001, invitation email names the pharmacy, role and inviter | **CLOSED.** Dedicated Member and Store admin invitations arrived in a real inbox from alpha and were accepted |
| APP-002, audit log attribution and duplicates | **CLOSED.** Owner and Store admin audit views verified on alpha |
| APP-003, dates and times | **CLOSED** on the evidence of Gate Q and the schedule-and-undo journey. One screen is unverified, see GD-4 |
| UX-001, "Finish signing in" | **CLOSED** at Gate Q; sign-in worked throughout Gate D |
| Added pharmacies keep their details | **CLOSED.** The paid second pharmacy kept its details |
| Display name | **CLOSED.** Saved and persisted |
| Member denial page; no-pharmacy message | **CLOSED.** Both verified |

## 4. The Gate Q known risk: payment journeys

| Journey | Result |
|---|---|
| Add a pharmacy, paid, with details | **PASS.** Details kept. The payment provider shows the matching paid invoice and the renewal |
| Schedule a removal, then undo | **PASS.** Restored to 2 active and 2 at renewal |
| Payment events reach alpha | **PASS.** The alpha webhook answered 200 for checkout completion and for the paid-add invoice |
| New registration, paid | **PASS.** Director-observed in session 1: the review screen showed $99 due now and $99 a month for one pharmacy. Checkout completion was delivered and the account went on to buy a second pharmacy |
| Add a pharmacy, not paid | **NOT COMPLETED.** See GD-3 |
| Billing page and provider portal round trip | **PASS.** Director-observed: opened the provider's billing portal as Owner, saw the paid $47.70 invoice and the $148 a month subscription for two pharmacies, and returned to Account & Billing |
| Removal at a period end; re-adding a removed pharmacy | **NOT RUN, by plan.** They need time to pass. Carried forward |

The known risk from Gate Q is discharged for the paid add, which was the path this release changed.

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

## 6. What must happen before the closeout commit

| # | What | Who |
|---|---|---|
| 1 | Written decision on GD-2. **Done.** Given 5 December and recorded in section 5 | Director |
| 2 | The Gate D sheet as a file: both sessions, the two build-information lines, the times, and each result. No link, code or key in it | Architect |
| 3 | The DEV apply evidence folder is present and its receipts show three committed migrations, ledger 74, 108 functions and every preservation check equal. Report those four facts in words | Director, with the Engineer |
| 4 | Engineer's records for the deployment, including the invitation settings step and the warning that a plain OwedBook deploy removes those settings | Engineer |
| 5 | QA records: this verdict, the Gate Q certificate and Amendment 01 installed byte for byte in the QA folder; state updated | QA Executor |
| 6 | Then the closeout commit on `qa/customer-feedback-01` in each repository: records only, no product file. OwedBook reaches `main` by pull request; Account & Billing by fast-forward. Afterwards a read-only check that no product file differs from the certified commits | Director; QA Executor for the check |

**Standing warning until the deploy file is changed:** any new OwedBook deploy switches the invitation email back to the generic one. Re-apply the settings step after every deploy and read the build-information page.

## 7. What may be said to the customer

- The release is live on alpha and the reported issues are fixed. APP-001 may be called fixed.
- Not to be claimed: removal at a period end and re-adding a removed pharmacy were not run on alpha.
- The existing pharmacy with missing details is a separate decision and is not corrected by this release.

## 8. What this verdict does not say

- That alpha, or any other environment, is ready for real customer data. GD-2 must be closed first, on the platform that will carry that data.
- That the invitation settings will survive the next OwedBook deploy.
- That the period-end and re-add journeys work on alpha.

## 9. Changes in revision 2

| Item | First issue | Revision 2 |
|---|---|---|
| GD-5 | Follow-up; portal not exercised | Closed by behavior. Portal round trip PASS, Director-observed |
| GD-7 | Follow-up; price not reported | Closed. $99 due now and $99 a month, Director-observed in session 1 |
| New registration journey | Pass by its effects | PASS, with the price check |
| Billing page and portal journey | Not reported | PASS |
| GD-2 | Awaiting the Director's decision | Decision recorded. Accepted for alpha with test data only. Stays open, with the condition for real customer data |
| Open follow-ups | Seven | Four: GD-1, GD-2, GD-3, GD-4. GD-6 remains a separate Director decision |

The verdict itself is unchanged: PASS WITH FOLLOW-UP.

---

## Glossary

- **Alpha** — the two deployed apps the customer tester uses.
- **Build information** — each app's page showing which commit is running and, for OwedBook, which invitation email it sends.
- **Closeout commit** — the one commit that puts the QA and deployment records into the repositories.
- **Dedicated invitation email** — OwedBook's own message naming the pharmacy, role and inviter.
- **Follow-up** — an open item recorded for a later session or module. It does not hold this release.
- **Query string** — the part of a web address after the question mark. In a sign-in link it carries the one-time secret.
- **Request log** — the lines the hosting platform records for each incoming request.
