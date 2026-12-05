# CUSTOMER_FEEDBACK_RWO_01 — Gate D sheet

**Closeout record · 5 December 2026 · Asia/Dhaka (UTC+06:00)**  
**QA Lead verdict, revision 2:** PASS WITH FOLLOW-UP.

The two sessions used alpha and test data. Times below are local. Where available, a time is taken from the visible screen clock or the relevant event and identified as such. “Time unrecorded” means the available record establishes the session or date but gives no reliable clock time. Quoted words are the Director’s report.

## Session 1 — 4 December 2026

| Time | What the Director did | What the Director saw and the result |
|---|---|---|
| Time unrecorded | Signed in as the existing Owner using the email in the test inbox and completed the Finish signing in step. | **Director-observed.** Sign-in completed and the Owner reached OwedBook. |
| Time unrecorded | Opened the Owner audit log, Profile, Pharmacy settings and Billing. | **Director-observed.** The Owner screens opened during the smoke check. |
| Time unrecorded | Signed out and looked for a way to start a new subscription. | **Director-observed.** The Login page offered no visible Home or Subscribe action. Browser Back did not recover the registration path. Opening the homepage directly let the Director continue. GD-1 remains open. |
| Time unrecorded, before checkout | Reviewed the new registration for one pharmacy. | **Director-observed.** The review showed $99 due now and $99 per month. GD-7 passed. |
| 15:32, Stripe checkout-completion delivery shown later | Paid in Stripe Sandbox for the new GateD Owner account, then checked activation and the first pharmacy. | **Director-observed.** The sandbox checkout showed the same price, the activation email arrived, and GateD Stark Test Pharmacy 01 appeared active with its saved details. New registration passed. |

## Session 2 — 5 December 2026

| Time | What the Director did | What the Director saw and the result |
|---|---|---|
| 10:58 sent, 11:01 accepted, audit times | Invited the test Member to Pharmacy 01 and accepted from the test inbox. | **Director-observed.** The dedicated invitation named the pharmacy, role and inviter. Acceptance and access granted appeared in the audit log. |
| 11:05 sent, 11:07 accepted, audit times | Invited the test Store admin to Pharmacy 01 and accepted from the test inbox. | **Director-observed.** The dedicated invitation named the pharmacy, role and inviter. The audit recorded acceptance, access granted and delegation of the Store admin role. The Owner kept account ownership. |
| 11:08–11:09, screen clocks | Opened Pharmacy 01, Billing, Settings and Audit as Store admin. | **Director-observed.** The three roles appeared on the roster. Billing was managed by the Owner. Settings were read-only and the audit showed Pharmacy 01 invitation and access activity. |
| 11:11, screen clock at start of add flow | Opened Billing as Owner and started adding Pharmacy 02. Reviewed the quote after correcting the rejected NPI entry. | **Director-observed.** The form rejected the invalid identifier. The successful quote showed $47.70 due now and $148 per month at renewal for two pharmacies. |
| 11:15, audit time | Confirmed and paid the quote in Stripe Sandbox. Returned to Billing and opened My Stores and the Owner audit log. | **Director-observed.** Payment was confirmed, Pharmacy 02 became active, and Billing showed two pharmacies with access and two billed at renewal. The Owner audit recorded the paid add, the renewal count moving from one to two, and automatic access granted to the Owner for Pharmacy 02. |
| 11:19, pharmacy-detail view recorded in audit | Selected Pharmacy 02 in Pharmacy settings. | **Director-observed.** The saved name, identifier, address, phone and pharmacy software appeared. The optional NCPDP field was blank. The paid-add details check passed. |
| About 11:21, Stripe portal session event | Opened the Stripe Sandbox billing portal as Owner and returned to Account & Billing. | **Director-observed.** The portal showed the paid $47.70 invoice for Pharmacy 02, $148 per month for two pharmacies, and 4 January 2027 as the next billing date. The return to Account & Billing worked. GD-5 passed by behavior. |
| 11:35, audit time | Scheduled Pharmacy 02 for removal at period end, then chose Keep this store. | **Director-observed.** The removal was scheduled for 4 January 2027 at 15:32 local time. Two pharmacies retained access and one was billed at renewal while removal was pending. Undo restored two with access and two at renewal. The Owner audit recorded both actions, attributed the requests to the Owner and showed the renewal count changing from two to one and back to two. Director: “all good and pass”. |
| 11:40–11:41, audit times | Checked the audit log as Owner and Store admin, then enabled views and system steps in the Owner view. | **Director-observed.** The Owner view included Pharmacy 02 and account billing activity. The Store admin view showed Pharmacy 01 activity. Enabling the option in the Owner view revealed OwedBook views, subscription updates and processing entries alongside the business events. |
| Time unrecorded | Started adding a third pharmacy and left at the quote. | **Director-observed.** No third pharmacy was created. Payment had not started, so the audit behavior for an add waiting on payment remains unjudged under GD-3 and T1-F-04. |
| Time unrecorded | Checked Admin Portal denial as the test Member, then saved a display name in Profile and refreshed. | **Director-observed.** Member denial passed. Director on profile persistence: “name saved and survived refresh”. |
| Time unrecorded | Removed the test Member’s pharmacy access as Owner, then checked the Member session. | **Director-observed.** The Member saw “You don’t have access to any pharmacy right now.” |
| Time unrecorded, delivery records at 15:32 on 4 December and 11:15 on 5 December | Opened Stripe Sandbox event deliveries for the alpha payment service. | **Director-observed.** Stripe showed HTTP 200 for initial checkout completion and the paid-add invoice. The selected later subscription update also showed HTTP 200 and reported that the update was applied. |
| Time unrecorded | Checked the DEV authentication provider settings. | **Director-observed.** Public sign-up was off and secure email change was on. Friday closed T1-F-05 for alpha and E-8 on that evidence and the Gate Q behavior. |
| Time unrecorded | Inspected the Cloud Run request log for sign-in confirmation requests. | **Director-observed.** Request entries showed a query string. The display was truncated and retention of the full one-time sign-in credential remains unverified. The Director accepted GD-2 for alpha with test data only. |

## Build information — QA Lead reads, 5 December 2026

Clock times were unrecorded. Both revisions match the Gate Q certificate. These two observations were made by the QA Lead.

- **OwedBook** — revision 2c1ee17bacd5b8adb130997b50bf54288190acae, invitation transport dedicated.
- **Account & Billing** — revision fabfaea11d73a418d010aa19c555dca3fd7677c4.

## DEV apply evidence

The deployment record reports three committed migrations, 0072 through 0074. The ledger reached 74, the catalogue contained 108 functions, and every preservation comparison was equal. The session evidence corroborates the changes through role-scoped audit results, retained paid-add pharmacy details and display-name persistence.

The deploy bundle identifies the following receipt filenames or filename patterns. The actual receipt files and the timestamped forward-apply filename were unavailable for this sheet. The Director and Engineer still need to confirm the evidence folder against the closeout requirement.

- guard-preflight.json
- forward-apply-〈time〉.json (timestamp placeholder from the bundle)
- catalog-before.json
- catalog-after.json
- compat-rolled-back.json

## Open, unverified or carried forward

| Item | Status at closeout |
|---|---|
| GD-1 | Open usability decision on what OwedBook Login should offer visitors who need to subscribe. |
| GD-2 / R-1 | Request logging was partly confirmed on Cloud Run alpha. Full credential retention is unverified. The Director accepted alpha use with test data only. Keep open until the sign-in credential is verified absent from Vercel production request logs and connected logging systems before real customer data is used. |
| GD-3 / T1-F-04 | The unpaid add stopped at the quote. Abandonment after payment starts and the corresponding audit presentation were unverified. |
| GD-4 | The OwedBook Billing notice while a removal was pending was unverified on alpha. Gate Q verified it on a production build with a seeded state. |
| GD-5 | Closed by behavior. A direct setting-by-setting billing configuration inspection was unperformed and Friday did not require it for this release. |
| GD-6 | The customer tester’s existing pharmacy still lacks details. Support correction was unperformed and requires a separate Director decision. |
| Period-end removal and re-add | Planned deferral. Actual removal at the period boundary and re-adding the removed pharmacy were untested on alpha. |
| Invitation transport after another deployment | Dedicated transport was verified on the current alpha revision. A plain OwedBook deployment clears the invitation settings. Reapply those settings and check the build information after each deployment. |
| T1-F-03 | Gate Q follow-up for development-only logging of the cross-app sign-in handoff. |
| W-D1 | Gate Q follow-up for quote expiry under a simulated billing clock. |
| R-2 | Gate Q follow-up for request information retained in development traces. |
| L-1 | Gate Q limitation on audit access for an Owner whose only pharmacy has been removed. |
| N-1 | Gate Q process follow-up for enforcing the route-export rule in build checks. |
| P-1 | Gate Q accepted limitation where old audit entries display a person’s current name after a rename. |
| P-3 | Gate Q follow-up for separating add-pharmacy payment events by environment. |

## Glossary

- **Alpha** — the deployed test environment exercised in these sessions.
- **Build information** — the app’s report of its running revision and, for OwedBook, its invitation transport.
- **Dedicated invitation** — the OwedBook email that identifies the pharmacy, role and inviter.
- **DEV apply receipt** — the deployment evidence recording migration completion or verification.
- **Director-observed** — a result seen and reported by the Director during the alpha walkthrough or dashboard checks.
- **Gate Q** — certification of the release before deployment.
- **Gate D** — verification of the deployed release.
- **Ledger** — the database record of applied migrations.
- **Webhook** — a payment event sent by Stripe to the application.
