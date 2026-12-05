# W-1 Clearance and Q2 Plan Amendment 01 — `CUSTOMER_FEEDBACK_RWO_01`

**From:** the QA Lead · **To:** the Director · **Date:** 3 December 2026
**Reviewed:** the Engineer's read-only answer W-1, profile writers
**Status:** review only. Nothing was run. Q2 and deployment are not released.

---

## 1. Verdict

**W-1 is cleared for candidate preparation.**

- The guard runs on updates only. Creating a profile row never reaches it.
- The only customer-session update of the profile table in either repository is the new name function, and it meets the guard's own rule.
- Sign-up, invitation and registration create the row by an insert from the sign-in service. The seed, the harness restore and migrations run without a customer session.
- No build on `main`, and no earlier commit the Engineer could find, writes that table from a customer session. So applying 0074 to shared DEV should not disturb a running build.
- The Return 03 patches are unchanged. Fingerprints are the same as in my Return 03 review.

**This clearance rests on reading.** The Engineer's own rehearsal had no sign-up trigger, so sign-up against the guard has never actually been run. That is carried into Q2 below, as you directed.

## 2. What W-1 turned up

| # | Fact | What it means |
|---|---|---|
| N-1 | **The sign-up trigger is not in the migration chain.** It comes from the baseline script that predates migration 0001. Its last recorded check on DEV was at the 0060 apply | A database built from migrations alone does not create profile rows at sign-up. QA's stack must install the baseline too, and prove the trigger is there before any profile test counts |
| N-2 | **Nothing copies a changed sign-in email into the profile row** | If a sign-in email ever changes, the audit log and invitation email keep printing the old one |
| N-3 | **The name rule is not applied when a profile row is created.** The sign-up function copies whatever name the sign-up carries | An over-long or malformed name could enter at creation, around the new rule |

## 3. The two paths you asked me to assess

You are right that no button in the app is not proof. Both paths go to the sign-in service directly. Anyone signed in holds what is needed to call it.

### 3.1 Direct sign-in email change

**Reachable?** Unknown. It depends on the hosted project's sign-in settings, which nobody has read.

| If the setting is | Then |
|---|---|
| Email change off | Path closed |
| Email change on, new address must be confirmed | A person can move to an address they really own. Their profile email goes stale (N-2). Truthfulness problem, not an access problem |
| Email change on, **no confirmation** | **Serious.** A person could set their sign-in email to an address they do not own. If an Owner later invites that address, the invitation would attach to the existing account, which the first person controls by password. They would gain that pharmacy |

- The third row is a risk I am raising, not a finding. I have no evidence the setting is that way.
- It is an existing condition. Nothing in this repair creates it, and no patch in this candidate would fix it. It is a setting.
- The guard does not help or hurt here. It protects the profile copy, not the sign-in record.

**What I need:** one read by you of the DEV sign-in settings: is email change allowed, and does it require confirmation? A read, no change. Q2 then tests the same thing on the isolated stack.

### 3.2 Initial-name validation

**Reachable?** Only if public sign-up is enabled on the hosted project. Also unread.

- With sign-up enabled, a person could create an account directly with any name: thousands of characters, or control characters. The sign-up function would store it.
- The guard would not catch it later. It checks a name only when the name changes.
- Blast radius is limited. The invitation email bounds and cleans the name itself. The screens escape it. The audit log would show the long name as written.
- Invited people and registering Owners are created by the server, with no name or a validated one. They are not this path.

**Options**

| Option | What | Effect on the candidate |
|---|---|---|
| **A (recommended if sign-up is off)** | Leave the code. Record it for production readiness. Q2 proves what happens | None |
| B (recommended if sign-up is on) | The sign-up function stores no name when the supplied one breaks the rule. It never refuses a sign-up | A small addition to migration 0074, as a second commit before the SHAs are bound |

**What I need:** the same settings read: is public sign-up enabled on DEV?

**Neither read blocks you from committing.** If the answer calls for option B, it goes in as one more commit on the same branch, before the `qa/` branch is cut.

## 4. Q2 plan amendment 01

Added to plan version 2 of 3 December. Everything else stands.

**New entry condition**

| # | Condition | Owner |
|---|---|---|
| EN-13 | The isolated stack is built with the baseline script as well as the migrations. Before any Part E check: the sign-up trigger is listed, enabled, and its function body is the one from migration 0049. If it is missing, Part E does not start | QA Executor |

**Part E, replaced row and new rows**

| ID | Check | Pass when |
|---|---|---|
| E-3 | Real profile creation on the full stack, guard in place: a direct sign-up; an invited person's first sign-in; an Owner registration to the point the account exists | A profile row exists each time, created by the trigger, with the right email. Nothing refused by the guard |
| E-7 | Direct sign-in email change, called against the local sign-in service as a signed-in person, under each setting: off; on with confirmation; on without | Recorded per setting: whether the sign-in email changed, and what the profile row, audit log and invitation email then show |
| E-8 | The takeover question from 3.1: with confirmation off, change to an unowned address, then have an Owner invite that address | Recorded exactly. If the first person gains the pharmacy, that is a High finding against the setting, and the DEV setting becomes a Gate D must-read |
| E-9 | Direct sign-up carrying a 5,000-character name, a name with control characters, and no name | Recorded: what is stored, and how the audit log, people list and invitation email show it. Sign-up itself must not fail |
| E-10 | A profile row that already holds an out-of-rule name: the person saves a valid name; then tries to save an invalid one | Valid save works. Invalid refused. The old bad value is replaced, never kept alongside |
| E-11 | Server-side update of a profile row; superadmin edit of an email | Both pass the guard |

**How these are recorded.** E-7 to E-9 run on the local sign-in service with settings QA controls. They show what the product does under each setting. They do not show how DEV is set. Only your read does that.

**Added to the DEV apply sheet, for later:** before 0074 is applied to DEV, read and record the profile table's triggers and grants, and confirm the sign-up trigger is present and enabled.

## 5. What I need from you

| # | Item | Blocks the commit? |
|---|---|---|
| 1 | Rulings from my Return 03 review, section 6: renames (P-1), payment-proof route (P-2), the add-pharmacy event defect (P-3), the no-live-pharmacy limit (L-1) | P-1 and P-2 could change code. Rule those first |
| 2 | Read of DEV sign-in settings: public sign-up on or off; email change on or off; confirmation required or not | No. A second commit covers it if needed |
| 3 | The revision running on alpha | No. Needed before Q2 |

## 6. Next step

Tell me your rulings on P-1 and P-2. If neither changes the code, say "go" and I will give you the commit commands for OwedBook first, one command at a time.

---

## Glossary

- **Baseline** — database objects that existed before migration 0001. The migration chain assumes them and does not create them.
- **Customer session** — a signed-in person's own connection to the database.
- **Guard** — the trigger in migration 0074 that checks every customer update of a profile row.
- **Profile row** — the app's own record of a person's name and email, separate from the sign-in record.
- **Public sign-up** — a setting that lets anyone create an account directly, without an invitation or a purchase.
- **Sign-in record** — the account held by the sign-in service: email, password, sessions.
- **Sign-up trigger** — the database hook that creates a profile row whenever the sign-in service creates an account.
- **W-1** — the read-only question about who writes the profile table.
