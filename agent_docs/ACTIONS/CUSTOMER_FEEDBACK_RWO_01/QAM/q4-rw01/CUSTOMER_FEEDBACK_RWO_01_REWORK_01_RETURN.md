# CUSTOMER_FEEDBACK_RWO_01 — Rework 01 return

**From:** the Engineer (Claudy) · **To:** the QA Lead, through the Director · **Date:** 3 December 2026, 18:10 Asia/Dhaka

Both findings are repaired in the working trees, uncommitted. The two candidate commits are untouched. No Git command that changes anything was run.

- **T1-F-01: repaired.** `cleanName` and its `NAME_MAX` moved to `src/server/profileName.ts`, with the rule and messages unchanged.
  - Both production builders now pass on both apps.
  - **One thing QA should know:** at the candidate commit, the **default** `next build` (Turbopack, which the Dockerfile's `npm run build` uses) **passes**. Only `next build --webpack` fails, with exactly QA's TS2344. I do not know which command the QA Executor ran.
- **T1-F-02: repaired for the console request log.** That log is written by Next's development server; a production server writes no request line. One framework setting in each app's `next.config.js` now keeps the confirmation address out of it.
  - Real email-link sign-ins and two invitation acceptances completed after the change.
- **Two exposures remain, outside what this order allows me to change:**
  - the hosting platform's own request log, not determinable from the files;
  - Next's development trace file `.next/dev/trace`, which records every request's full address and has no `next.config` setting.

  Both are in section 5 with options.

## 1. Heads as found, and status now

| Checkout | Branch | Head as found (confirmed before any change) | Head now |
|---|---|---|---|
| OwedBook `cyph-v1-dev` | `qa/customer-feedback-01` | `f2d1b4c3bc2f179045e11598d5d195a5f0202402` | unchanged |
| Account & Billing `cyph-payment-portal-dev-v1` | `qa/customer-feedback-01` | `5d4c4fd0b10809d7749dbdb3a44488407ca03c0f` | unchanged |

`git status --short`, OwedBook (the response log for this return is added after this file is written, so it is the last line):
```
 M CHANGELOG.md
 M agent_docs/ACTIONS/CUSTOMER_FEEDBACK_RWO_01/JOURNAL.md
 M agent_docs/SESSIONS/session_2026-12-03.md
 M next.config.js
 M src/__tests__/customer-feedback/profile-name-route.test.ts
 M src/app/api/profile/name/route.ts
?? agent_docs/RESPONSES/response_2026-12-03_151000_cf-rwo01-walk-stack-build-sheet.md
?? agent_docs/RESPONSES/response_2026-12-03_180600_cf-rwo01-rework-01-return.md
?? src/server/profileName.ts
```

`git status --short`, Account & Billing (the 11 retained QA ZIPs, still untracked, are omitted; `QAM/` is the QA Executor's folder, present before I started, not touched):
```
 M CHANGELOG.md
 M agent_docs/ACTIONS/CUSTOMER_FEEDBACK_RWO_01/JOURNAL.md
 M agent_docs/SESSIONS/session_2026-12-03.md
 M next.config.js
?? agent_docs/ACTIONS/CUSTOMER_FEEDBACK_RWO_01/QAM/
?? agent_docs/RESPONSES/response_2026-12-03_151000_cf-rwo01-walk-stack-build-sheet.md
?? agent_docs/RESPONSES/response_2026-12-03_180600_cf-rwo01-rework-01-return.md
```

## 2. Changed and new paths, with SHA-256 as they now stand

**OwedBook**

| Path | Kind | SHA-256 |
|---|---|---|
| `src/server/profileName.ts` | new, product (T1-F-01) | `d2d30510a38428356078f3ee4045c400fb6ba6212be39b2639be90c2ff7c0b3b` |
| `src/app/api/profile/name/route.ts` | changed, product (T1-F-01) | `65a146622d4d62789cc3ff819ccdea0838d30807b6ef7a2b1f6e109428d4350a` |
| `src/__tests__/customer-feedback/profile-name-route.test.ts` | changed, test: import path only | `f688093aa28cff6913b6574c7ca35afcb913dad790daf91a67d6b0b6ea544dd4` |
| `next.config.js` | changed, configuration (T1-F-02) | `95c3ae860767c88181f7ef2d40cc7364c54534d414c62beda14631fdfca4ee6a` |
| `CHANGELOG.md` | changed, record | `c69534f0e8fe308c74dfc85a26022242fd4cbcb2bf9f8de393938495fbed86f1` |
| `agent_docs/SESSIONS/session_2026-12-03.md` | changed, record | `3045e6112a9ab971f7e73ddb9733b204c7d7a02261f684cbb692f95f9fa6d8b5` |
| `agent_docs/ACTIONS/CUSTOMER_FEEDBACK_RWO_01/JOURNAL.md` | changed, record | `b35409ec4bd6a94e227264dada097651a1628639132c8d5aa5330f37cff15ed1` |
| `agent_docs/RESPONSES/response_2026-12-03_151000_cf-rwo01-walk-stack-build-sheet.md` | new, record (the walk stack build sheet, with a one-line provenance header) | `aae614bcd58d591b211f7de8153ab33185ef9d6f621498c9f01db90102eb3a64` |
| `agent_docs/RESPONSES/response_2026-12-03_180600_cf-rwo01-rework-01-return.md` | new, record: a copy of this file | not listed inside itself; given in the chat |

**Account & Billing**

| Path | Kind | SHA-256 |
|---|---|---|
| `next.config.js` | changed, configuration (T1-F-02) | `69eed1745450d5877df310048c122b7f9fe69b4cc0c8afd57eb3a9a40c6bfab4` |
| `CHANGELOG.md` | changed, record | `d319c4ff2025e6545a3912eba1ce02e055e8a2e405a0576a4f8d81a04dc28089` |
| `agent_docs/SESSIONS/session_2026-12-03.md` | changed, record (same text as OwedBook's) | `3045e6112a9ab971f7e73ddb9733b204c7d7a02261f684cbb692f95f9fa6d8b5` |
| `agent_docs/ACTIONS/CUSTOMER_FEEDBACK_RWO_01/JOURNAL.md` | changed, record | `b35409ec4bd6a94e227264dada097651a1628639132c8d5aa5330f37cff15ed1` |
| `agent_docs/RESPONSES/response_2026-12-03_151000_cf-rwo01-walk-stack-build-sheet.md` | new, record | `aae614bcd58d591b211f7de8153ab33185ef9d6f621498c9f01db90102eb3a64` |
| `agent_docs/RESPONSES/response_2026-12-03_180600_cf-rwo01-rework-01-return.md` | new, record: a copy of this file | given in the chat |

No migration, no other product file, and no test weakened or removed. The one test change is its import line.

## 3. Full diff

### 3a. Product, configuration and test

```diff
diff --git a/next.config.js b/next.config.js
index 67c9b34..1b03b8a 100644
--- a/next.config.js
+++ b/next.config.js
@@ -8,6 +8,9 @@ const nextConfig = {
   },
   output: "standalone",
   reactStrictMode: true,
+  // T1-F-02: the development server's request log prints each request's full address. Never print the email-link
+  // confirmation address, whose query carries the one-time sign-in secret. (Production `next start` writes no request log.)
+  logging: { incomingRequests: { ignore: [/^\/api\/auth\/confirm\?/] } },
   // Do not let `next dev` write the managed agent-rules block into CLAUDE.md / AGENTS.md
   // (root CLAUDE.md is the protected workflow entry; VIK round-two amendment, 2026-10-14).
   agentRules: false,
diff --git a/src/__tests__/customer-feedback/profile-name-route.test.ts b/src/__tests__/customer-feedback/profile-name-route.test.ts
index 3ed44d0..ac14bbb 100644
--- a/src/__tests__/customer-feedback/profile-name-route.test.ts
+++ b/src/__tests__/customer-feedback/profile-name-route.test.ts
@@ -11,7 +11,8 @@ jest.mock('@/utils/supabase/server', () => ({ createClient: async () => ({
   rpc: async (fn: string, args: unknown) => { mock.rpc.push({ fn, args }); return mock.rpcResult; },
 }) }));
 jest.mock('@/server/invitationMail', () => ({ dispatchInvitation: jest.fn() }));
-import { cleanName, POST } from '@/app/api/profile/name/route';
+import { POST } from '@/app/api/profile/name/route';
+import { cleanName } from '@/server/profileName';
 
 const OWN = 'http://localhost:3000';
 const post = (body: unknown, origin: string | null = OWN) => POST(new NextRequest(`${OWN}/api/profile/name`, { method: 'POST', headers: { 'content-type': 'application/json', ...(origin ? { origin } : {}) }, body: JSON.stringify(body) }));
diff --git a/src/app/api/profile/name/route.ts b/src/app/api/profile/name/route.ts
index 297e138..e357752 100644
--- a/src/app/api/profile/name/route.ts
+++ b/src/app/api/profile/name/route.ts
@@ -4,19 +4,12 @@
 // here can change an email address, a password, a role or anyone else's record.
 import { type NextRequest } from 'next/server';
 import { err, ok, sameOrigin } from '@/server/staff';
+import { cleanName, NAME_MAX } from '@/server/profileName';
 import { createClient } from '@/utils/supabase/server';
 
 export const dynamic = 'force-dynamic';
 export const runtime = 'nodejs';
 
-export const NAME_MAX = 80;
-/** Trimmed, inner whitespace collapsed; null when it is not an acceptable name (same rule as the database function). */
-export function cleanName(value: unknown): string | null {
-  if (typeof value !== 'string') return null;
-  const name = value.replace(/\s+/g, ' ').trim();
-  return name.length >= 1 && name.length <= NAME_MAX && !/[\u0001-\u001f\u007f]/.test(name) ? name : null;
-}
-
 export async function POST(request: NextRequest) {
   if (!sameOrigin(request)) return err(403, 'forbidden', 'Request refused.');
   const body = await request.json().catch(() => null);
diff --git a/src/server/profileName.ts b/src/server/profileName.ts
new file mode 100644
index 0000000..373b55a
--- /dev/null
+++ b/src/server/profileName.ts
@@ -0,0 +1,9 @@
+// Customer feedback repair (CF-06; Director ruling D-5) — the display-name rule used by POST /api/profile/name.
+// Kept out of the route file: a Next.js route file may export only its handlers and route settings (T1-F-01).
+export const NAME_MAX = 80;
+/** Trimmed, inner whitespace collapsed; null when it is not an acceptable name (same rule as the database function). */
+export function cleanName(value: unknown): string | null {
+  if (typeof value !== 'string') return null;
+  const name = value.replace(/\s+/g, ' ').trim();
+  return name.length >= 1 && name.length <= NAME_MAX && !/[\u0001-\u001f\u007f]/.test(name) ? name : null;
+}
diff --git a/next.config.js b/next.config.js
index 3f558d4..712f54c 100644
--- a/next.config.js
+++ b/next.config.js
@@ -8,6 +8,9 @@ const nextConfig = {
   },
   output: "standalone",
   reactStrictMode: true,
+  // T1-F-02: the development server's request log prints each request's full address. Never print the email-link
+  // confirmation address, whose query carries the one-time sign-in secret. (Production `next start` writes no request log.)
+  logging: { incomingRequests: { ignore: [/^\/api\/auth\/confirm\?/] } },
   images: {
     remotePatterns: [
       {
```

### 3b. Records

The walk stack response log is the build sheet already returned, with a one-line provenance header (fingerprint in section 2). The response log for this return is a copy of this file. Every other record change follows.

```diff
# OwedBook
diff --git a/CHANGELOG.md b/CHANGELOG.md
index a957299..e2ae562 100644
--- a/CHANGELOG.md
+++ b/CHANGELOG.md
@@ -3,6 +3,10 @@
 > Documentation/playbook change log per CLAUDE.md Changelog Protocol.
 > `[CC]` = Claude Code · `[TS]` = Tony Stark manual edits.
 
+## 2026-12-03 12:06 UTC — [CC] Claude Code
+- **Updated:** `agent_docs/SESSIONS/session_2026-12-03.md`, `agent_docs/ACTIONS/CUSTOMER_FEEDBACK_RWO_01/JOURNAL.md`; new response files `agent_docs/RESPONSES/response_2026-12-03_151000_cf-rwo01-walk-stack-build-sheet.md` and `agent_docs/RESPONSES/response_2026-12-03_180600_cf-rwo01-rework-01-return.md`.
+- **Reason:** Director walk stack build sheet; Engineer Rework Order 01 (T1-F-01, T1-F-02), repairs left uncommitted for independent QA.
+
 ## 2026-12-03 06:50 UTC — [CC] Claude Code
 - **New:** `agent_docs/ACTIONS/CUSTOMER_FEEDBACK_RWO_01/` — README, candidate note (product commit `513c9bb`, patch `8d8f60c2…ac87077`), scope amendment and rulings of 2 and 3 Dec 2026, D-15 contract note, journal, return and patch fingerprints.
 - **New:** `agent_docs/SESSIONS/session_2026-12-02.md`, `agent_docs/SESSIONS/session_2026-12-03.md`; seven `agent_docs/RESPONSES/response_2026-12-0*_cf-rwo01-*.md` (recon, engineering returns 01 to 03, W-1, two Stripe answers).
diff --git a/agent_docs/ACTIONS/CUSTOMER_FEEDBACK_RWO_01/JOURNAL.md b/agent_docs/ACTIONS/CUSTOMER_FEEDBACK_RWO_01/JOURNAL.md
index a7d981a..f67c455 100644
--- a/agent_docs/ACTIONS/CUSTOMER_FEEDBACK_RWO_01/JOURNAL.md
+++ b/agent_docs/ACTIONS/CUSTOMER_FEEDBACK_RWO_01/JOURNAL.md
@@ -50,3 +50,10 @@ Append-only. Entries for 2 December 2026 are the journal drafts from each engine
 - **Records:** installed by the Engineer as files; the Director commits them. The final candidate SHA is that records commit.
 - **Not established:** no browser run, no provider-backed journey, no real email, nothing applied to DEV or SCRATCH. One real paid add remains required before release.
 - **Standing rules kept:** deployment ON HOLD. Q2 and Gate D not released. Only a certified `qa/` branch may merge to `main`. F02 stays open.
+
+## 2026-12-03 (evening) Asia/Dhaka — walk stack and Rework 01
+
+- **Walk stack:** built for the Director's walkthrough on the candidate commits; all hand-over checks passed; W-D1 (pharmacy-details save judges quote expiry by real time under a simulated clock) recorded for adjudication.
+- **Rework 01 (Director's exception to the hold, two findings only):** T1-F-01 repaired by moving `cleanName` and its `NAME_MAX` into `src/server/profileName.ts`; the webpack production build that failed now passes. T1-F-02: the request line came from Next's development request log; `logging.incomingRequests.ignore` set in both apps for the confirmation address; production `next start` writes no request line. Real email-link sign-ins and an invitation acceptance completed after the change on a local stack.
+- **Remaining risks reported:** the hosting platform's request log (not determinable from the deployment files); Next's development trace file `.next/dev/trace` records request addresses with their query (development only, kept out of Git and of the image).
+- **State:** repairs uncommitted on `qa/customer-feedback-01` in both checkouts; the QA Executor verifies before anything is committed. Deployment ON HOLD; Q2 Track 2 and Gate D not released.
diff --git a/agent_docs/SESSIONS/session_2026-12-03.md b/agent_docs/SESSIONS/session_2026-12-03.md
index c555151..3e0d677 100644
--- a/agent_docs/SESSIONS/session_2026-12-03.md
+++ b/agent_docs/SESSIONS/session_2026-12-03.md
@@ -49,3 +49,21 @@
 
 ## Files Changed This Session
 - See the records-install entry above.
+
+## Later on 3 December 2026 (appended)
+
+### 15:10 — COMPLETE
+**Task:** Director walk stack built locally (`~/NEXTJS/CYBER_PHARMA/WALK_STACK/`), on `qa/customer-feedback-01` OwedBook `f2d1b4c` (development mode; production build failing, T1-F-01) and Account & Billing `5d4c4fd` (production build).
+**Files changed:** none in either repository.
+**Tests:** six hand-over checks passed; one real browser sign-in per app.
+**Notes:** build sheet at `agent_docs/RESPONSES/response_2026-12-03_151000_cf-rwo01-walk-stack-build-sheet.md`. Defect W-D1 recorded, not repaired.
+
+### 15:55 — APPROVED → IN PROGRESS
+**Task:** Engineer Rework Order 01 (QA Lead, under the Director's authorization): T1-F-01 (OwedBook production build) and T1-F-02 (sign-in secret in request logs). Working tree only, uncommitted.
+**Approved at:** 15:55 (Director's authorization of 3 December 2026)
+
+### 18:05 — COMPLETE
+**Task:** Rework 01 repairs and proof.
+**Files changed:** OwedBook `src/server/profileName.ts` (new), `src/app/api/profile/name/route.ts`, `src/__tests__/customer-feedback/profile-name-route.test.ts`, `next.config.js`; Account & Billing `next.config.js`. Records: this file, `CHANGELOG.md`, the work-order journal, two response logs.
+**Tests:** OwedBook 569/569, Account & Billing 635/635; typecheck and lint exit 0 in both; production builds exit 0 in both apps with both builders (Turbopack default and webpack).
+**Notes:** report at `agent_docs/RESPONSES/response_2026-12-03_180600_cf-rwo01-rework-01-return.md`. Remaining risks: hosted platform request log (not determinable from files); development trace file `.next/dev/trace`. Not committed: the Director commits after the QA Executor verifies.
# Account & Billing
diff --git a/CHANGELOG.md b/CHANGELOG.md
index ff68b86..95916f8 100644
--- a/CHANGELOG.md
+++ b/CHANGELOG.md
@@ -1,5 +1,9 @@
 # CHANGELOG
 
+## 2026-12-03 12:06 UTC — [CC] Claude Code
+- **Updated:** `agent_docs/SESSIONS/session_2026-12-03.md`, `agent_docs/ACTIONS/CUSTOMER_FEEDBACK_RWO_01/JOURNAL.md`; new response files `agent_docs/RESPONSES/response_2026-12-03_151000_cf-rwo01-walk-stack-build-sheet.md` and `agent_docs/RESPONSES/response_2026-12-03_180600_cf-rwo01-rework-01-return.md`.
+- **Reason:** Director walk stack build sheet; Engineer Rework Order 01 (T1-F-01, T1-F-02), repairs left uncommitted for independent QA.
+
 ## 2026-12-03 06:50 UTC — [CC] Claude Code
 - **New:** `agent_docs/ACTIONS/CUSTOMER_FEEDBACK_RWO_01/` — README, candidate note (product commit `3665efa`, patch `6d4f681e…779473b`), scope amendment and rulings of 2 and 3 Dec 2026, D-15 contract note (beside `ABM007_FINAL/CONTRACTS/EMAIL_AND_STRIPE.md`, which is not edited), journal, return and patch fingerprints.
 - **New:** `agent_docs/SESSIONS/session_2026-12-02.md`, `agent_docs/SESSIONS/session_2026-12-03.md`; seven `agent_docs/RESPONSES/response_2026-12-0*_cf-rwo01-*.md` (recon, engineering returns 01 to 03, W-1, two Stripe answers).
diff --git a/agent_docs/ACTIONS/CUSTOMER_FEEDBACK_RWO_01/JOURNAL.md b/agent_docs/ACTIONS/CUSTOMER_FEEDBACK_RWO_01/JOURNAL.md
index a7d981a..f67c455 100644
--- a/agent_docs/ACTIONS/CUSTOMER_FEEDBACK_RWO_01/JOURNAL.md
+++ b/agent_docs/ACTIONS/CUSTOMER_FEEDBACK_RWO_01/JOURNAL.md
@@ -50,3 +50,10 @@ Append-only. Entries for 2 December 2026 are the journal drafts from each engine
 - **Records:** installed by the Engineer as files; the Director commits them. The final candidate SHA is that records commit.
 - **Not established:** no browser run, no provider-backed journey, no real email, nothing applied to DEV or SCRATCH. One real paid add remains required before release.
 - **Standing rules kept:** deployment ON HOLD. Q2 and Gate D not released. Only a certified `qa/` branch may merge to `main`. F02 stays open.
+
+## 2026-12-03 (evening) Asia/Dhaka — walk stack and Rework 01
+
+- **Walk stack:** built for the Director's walkthrough on the candidate commits; all hand-over checks passed; W-D1 (pharmacy-details save judges quote expiry by real time under a simulated clock) recorded for adjudication.
+- **Rework 01 (Director's exception to the hold, two findings only):** T1-F-01 repaired by moving `cleanName` and its `NAME_MAX` into `src/server/profileName.ts`; the webpack production build that failed now passes. T1-F-02: the request line came from Next's development request log; `logging.incomingRequests.ignore` set in both apps for the confirmation address; production `next start` writes no request line. Real email-link sign-ins and an invitation acceptance completed after the change on a local stack.
+- **Remaining risks reported:** the hosting platform's request log (not determinable from the deployment files); Next's development trace file `.next/dev/trace` records request addresses with their query (development only, kept out of Git and of the image).
+- **State:** repairs uncommitted on `qa/customer-feedback-01` in both checkouts; the QA Executor verifies before anything is committed. Deployment ON HOLD; Q2 Track 2 and Gate D not released.
diff --git a/agent_docs/SESSIONS/session_2026-12-03.md b/agent_docs/SESSIONS/session_2026-12-03.md
index c555151..3e0d677 100644
--- a/agent_docs/SESSIONS/session_2026-12-03.md
+++ b/agent_docs/SESSIONS/session_2026-12-03.md
@@ -49,3 +49,21 @@
 
 ## Files Changed This Session
 - See the records-install entry above.
+
+## Later on 3 December 2026 (appended)
+
+### 15:10 — COMPLETE
+**Task:** Director walk stack built locally (`~/NEXTJS/CYBER_PHARMA/WALK_STACK/`), on `qa/customer-feedback-01` OwedBook `f2d1b4c` (development mode; production build failing, T1-F-01) and Account & Billing `5d4c4fd` (production build).
+**Files changed:** none in either repository.
+**Tests:** six hand-over checks passed; one real browser sign-in per app.
+**Notes:** build sheet at `agent_docs/RESPONSES/response_2026-12-03_151000_cf-rwo01-walk-stack-build-sheet.md`. Defect W-D1 recorded, not repaired.
+
+### 15:55 — APPROVED → IN PROGRESS
+**Task:** Engineer Rework Order 01 (QA Lead, under the Director's authorization): T1-F-01 (OwedBook production build) and T1-F-02 (sign-in secret in request logs). Working tree only, uncommitted.
+**Approved at:** 15:55 (Director's authorization of 3 December 2026)
+
+### 18:05 — COMPLETE
+**Task:** Rework 01 repairs and proof.
+**Files changed:** OwedBook `src/server/profileName.ts` (new), `src/app/api/profile/name/route.ts`, `src/__tests__/customer-feedback/profile-name-route.test.ts`, `next.config.js`; Account & Billing `next.config.js`. Records: this file, `CHANGELOG.md`, the work-order journal, two response logs.
+**Tests:** OwedBook 569/569, Account & Billing 635/635; typecheck and lint exit 0 in both; production builds exit 0 in both apps with both builders (Turbopack default and webpack).
+**Notes:** report at `agent_docs/RESPONSES/response_2026-12-03_180600_cf-rwo01-rework-01-return.md`. Remaining risks: hosted platform request log (not determinable from files); development trace file `.next/dev/trace`. Not committed: the Director commits after the QA Executor verifies.
```

## 4. Proof

All builds, suites and server runs used exact copies of the trees in `~/NEXTJS/CYBER_PHARMA/REWORK_01_WORK/`, made by `git archive` of each head plus the working-tree files. This kept the checkouts' own `.next/` and `next-env.d.ts` unchanged. The copies:
- `ob-head`, `pp-head`: the candidates;
- `ob-f01`: OwedBook with the build fix only;
- `ob-after`, `pp-after`: identical to today's working trees.

### 4a. T1-F-01

**Cause.** Next 16.4.5's route type check (`node_modules/next/dist/build/webpack/plugins/next-types-plugin/index.js:45-67`) accepts only these exports from a route file: the HTTP handlers, `config`, `generateStaticParams`, `instant`, `prefetch`, `ensureStatic`, `unstable_dynamicStaleTime`, `revalidate`, `dynamic`, `dynamicParams`, `fetchCache`, `preferredRegion`, `runtime` and `maxDuration`. The route exported `cleanName` and `NAME_MAX`. `NAME_MAX` moved too, because `cleanName`'s rule uses it and leaving it would keep a second disallowed export.

**Production builds, exit codes:**

| Tree | `next build` (default, Turbopack: what `npm run build` and the Dockerfile run) | `next build --webpack` |
|---|---|---|
| OwedBook at candidate `f2d1b4c` | **0** | **1**: `.next/types/app/api/profile/name/route.ts(14,13): error TS2344 … Property 'cleanName' is incompatible with index signature` (QA's error, reproduced) |
| OwedBook, build fix only | 0 | 0 |
| **OwedBook, working tree** | **0** | **0** |
| Account & Billing at candidate `5d4c4fd` | 0 | 0 |
| **Account & Billing, working tree** | **0** | **0** |

**OwedBook checks on the working tree:**
- Full suite: `npx jest`, exit 0, **70/70 suites, 569/569 tests**. `profile-name-route.test.ts` passes all 21 tests, including the `cleanName` cases, now imported from the new module.
- Typecheck: `npx tsc --noEmit`, exit 0.
- Lint: `npx eslint .`, exit 0, 0 errors and 38 warnings (the same count as before).

**Account & Billing, extra check:** its suite (42/42 suites, 635/635 tests), typecheck (exit 0) and lint (exit 0, 28 warnings, unchanged) all pass.

**Route export scan.** Every `route.ts` under `src/app` was checked against the list above.

| | Before | After |
|---|---|---|
| OwedBook (20 route files) | `src/app/api/profile/name/route.ts`: `NAME_MAX`, `cleanName` | **none** |
| Account & Billing (27 route files) | none | **none** |

### 4b. T1-F-02, step one: cause

1. **What writes the line: the framework, in development mode only.** It is `node_modules/next/dist/server/dev/log-requests.js`, function `logIncomingRequests`, which writes `` `${request.method} ${url} …` `` with the full `request.url`. It is called only from `node_modules/next/dist/server/dev/next-dev-server.js:365`. No application code writes it.
2. **A production server writes no request line.** Over a full email-link sign-in, `next start` logged **0 request lines of any kind**: OwedBook 0, Account & Billing 0, before and after the change (table 4d). This matches the code, where only the development server calls the request logger. I did not run the deployed form, `node server.js` from the standalone output, separately.
3. **Application code that logs an address, query string, link or token in the sign-in and invitation paths, in either app: none.** Every logging call was read:
   - `src/server/emailLink.ts:21` (both apps): step and reason only ("never the token or the address");
   - `src/server/handoff.ts:24` (both apps): step and reason only ("no query values, ever");
   - `src/server/invitationMail.ts:27` (OwedBook): step and status codes only;
   - `src/server/errors.ts:59` (Account & Billing): scope and code, with email addresses masked;
   - `src/utils/get-user-role.ts` (both apps): a database error object;
   - the `error.tsx` boundaries: browser console only.
4. **Account & Billing has the same exposure** on its own `/api/auth/confirm`: 1 line carrying the query before the change, in development mode (table 4d).
5. **The hosting platform's request log: not determinable from the files.** The deployment files show:
   - Cloud Run, managed (`cloudbuild.yaml`: `gcloud run deploy … --platform managed`);
   - the standalone production server (`Dockerfile`: `CMD ["node", "server.js"]`).

   No file configures or describes the platform's own request logging. See remaining risk R-1.

**A second exposure, found while proving the first: the development trace file.** Next's development server also writes `.next/dev/trace`:
- each request is a `handle-request` entry tagged with the full address (`next-dev-server.js:380`: `trace('handle-request', undefined, { url: req.url })`);
- after the change, the trace file in each development-mode copy still held the confirmation query;
- it is not a request-log line, and the installed version has no `next.config` setting for it. See R-2.

### 4c. T1-F-02, step two: repair

One framework setting in each app's `next.config.js`:

```js
logging: { incomingRequests: { ignore: [/^\/api\/auth\/confirm\?/] } },
```

- **Supported by the installed Next 16.4.5:** typed at `dist/server/config-shared.d.ts:282-302`, validated at `dist/server/config-schema.js:754-758`, applied by `ignoreLoggingIncomingRequests` in `dist/server/dev/log-requests.js`, which tests each pattern against `request.url`.
- **Effect:** a confirmation request that carries a query is not printed at all. Every other request, including `POST /api/auth/confirm` (which has no query), is still printed.
- **Not touched:** the link shape, the email template, the confirmation flow, the sign-in service settings and any dashboard.

### 4d. T1-F-02 proof: counts only

The measurement stack was separate backing services of my own (`walk-rw-*`, ports 5710–5715, removed afterwards), loaded with the same synthetic `@walk.test` cast. The apps ran on 3000 and 3001.
- The walk stack's containers and data were not touched.
- Its two app processes were stopped during the runs and restarted afterwards; they report the same build information as before.

Server output was held in memory; only counts and a masked copy were saved. Afterwards, no saved file contains a token.

| Run | App | Mode | Tree | Lines carrying the confirmation query | Request lines (any address) | Request lines for `/api/auth/confirm` | Real email-link sign-in |
|---|---|---|---|---|---|---|---|
| before | OwedBook | dev | candidate | **1** | 8 | 2 (GET with query, POST) | `nobody@walk.test`: signed in |
| after | OwedBook | dev | working tree | **0** | 7 | 1 (POST only) | `nobody@walk.test`: signed in |
| before | OwedBook | prod (`next start`) | build fix only | **0** | 0 | 0 | `nobody@walk.test`: signed in |
| after | OwedBook | prod | working tree | **0** | 0 | 0 | `owner@walk.test`: signed in |
| before | Account & Billing | dev | candidate | **1** | 10 | 2 | `other-owner@walk.test`: signed in |
| after | Account & Billing | dev | working tree | **0** | 9 | 1 | `other-owner@walk.test`: signed in |
| before | Account & Billing | prod | candidate | **0** | 0 | 0 | `other-owner@walk.test`: signed in |
| after | Account & Billing | prod | working tree | **0** | 0 | 0 | `other-owner@walk.test`: signed in |
| after + invitation | OwedBook | prod | working tree | **0** | 0 | 0 | `owner@walk.test` signed in, invited, invitee accepted |
| after + invitation | OwedBook | dev | working tree | **0** | 21 | 2 (both POST) | `owner@walk.test` signed in, invited, invitee accepted |

"Signed in" means all of the following:
- the email arrived in the local mail viewer, with one link, to `/api/auth/confirm`;
- the page read "Finish signing in" with the button "Sign in";
- after pressing the button, the browser landed on `/owedbook` or `/dashboard` with the app's session cookie.

**Invitation acceptance after the change, through the browser.** The Owner signed in and opened `/admin-portal/stores/<Walk Main>/invite`, entered the address, chose Member and pressed "Send invitation". The list then showed "… · Member · pending · 4 sends left". The hosted invitation email arrived, "Your sign-in link", with one link to `/api/auth/confirm`. The invitee opened it, saw "Finish signing in", pressed "Sign in" and landed on "Your invitations", which listed "Walk Main Pharmacy, Role: Member". The invitee pressed "Accept invitation" and landed on `/owedbook` as "Member (Member of 1 pharmacy)".
- In production mode the invitee was `admin@walk.test`, invited as a Member.
- In development mode the invitee was `invitee2@walk.test`, added to the measurement stack's mail allowlist only.
- A first attempt (`member@walk.test`, production mode) also completed. The database shows it accepted and its membership inserted by its own functions; only my script's readout afterwards failed, waiting for an element `/owedbook` does not have. I fixed the readout and ran the two invitations above.

Evidence: `REWORK_01_WORK/proof/measure_*.json` (counts and flow steps) and `proof/server_*.masked.log` (every query value replaced by `<masked>`).

## 5. Remaining risks, with options

**R-1: the hosting platform's request log may record the confirmation address with its secret.**
- **Status:** not determinable from the deployment files (Cloud Run, managed; no logging setting in any file).
- **Why it matters:** if the platform records the full address, anyone who can read those logs within the link's lifetime could open the address and press "Sign in" before the person does. Opening the address only stores the context; the one-time secret is used when the button is pressed. The code alone cannot close this.
- **Options, for the QA Lead and the Director:**
  - (a) Read the platform's log settings and documentation, or a sample request entry with the query masked, to settle the question. This needs cloud access, which I did not use.
  - (b) If it is recorded: exclude or redact that address in the platform's logging. This is a dashboard or logging-sink change.
  - (c) Change the link so the secret is not in the query, for example in the fragment, and have the page post it. This changes the link shape, email template and flow, which this order excludes.
  - (d) Shorten the sign-in link lifetime in the sign-in service settings. This reduces the window but does not close it.

**R-2: Next's development trace file records request addresses with their query.**
- **What:** `.next/dev/trace`, written only by the development server (`next-dev-server.js:380`).
- **Where it stays:** `.next/` is excluded from Git (`.gitignore`) and from the container build (`.dockerignore`), and production `next start` writes no request entries there. So the file stays on the machine where development mode ran.
- **No `next.config` setting controls it.** The only switch I found is the undocumented environment variable `NEXT_TRACE_SPAN_THRESHOLD_MS` (`dist/trace/trace.js:70`), and I did not use it.
- **Options:**
  - (a) Accept for local development: single-use links on local and test stacks only.
  - (b) Set that variable in the development command. This is undocumented, and it would change `package.json` or each person's environment.
  - (c) Have rigs delete or mask `.next/dev/trace` after any development-mode run that uses real links.
- **Note for the QA Executor:** their own development-mode folders probably hold such a file. I did not look in or touch any QA folder.

## 6. Section 5 answers (names and paths only)

**6.1 How this repository applies migrations to SCRATCH**

- **Script:** `scripts/apply-forward.mjs` in OwedBook ("fenced SCRATCH replay; ledgered forward apply; never reset DEV"). It reads its settings through `scripts/rls-harness/lib/env.mjs` (`loadEnv`, `validateConfig`, `assertScratch`).
- **Exact command** (from the repository root, following the recorded DEV apply in `agent_docs/ACTIONS/APBM-007A-CYBER-PHARMA/EVIDENCE/apply/dev-0053-0060/APPLY_BUNDLE.md`, with SCRATCH values):
  ```
  RLS_HARNESS_PREFIX=APBM_SCRATCH_ APBM_TARGET=scratch APBM_PROJECT_REF=<SCRATCH project reference> \
  APBM_EVIDENCE_DIR=<absolute path inside an allowed evidence folder> \
  node scripts/apply-forward.mjs apply --manifest "$APBM_EVIDENCE_DIR/migration-inventory.json" --before <catalogue receipt>.json [--through NNNN]
  ```
- **Steps before it:**
  - `node scripts/apply-forward.mjs inventory` writes `migration-inventory.json`, with the same settings;
  - `node scripts/dev-verify.mjs` writes the catalogue receipt `catalog.json`, used for `--before`;
  - a full rebuild is `node scripts/apply-forward.mjs scratch-reset --manifest …`, which also needs `APBM_ALLOW_DESTRUCTIVE=<SCRATCH reference>`.
- **Settings it reads:**
  - from `.env.local`: `APBM_SCRATCH_DB_URL`, `APBM_SCRATCH_SUPABASE_URL`, `APBM_SCRATCH_PUBLISHABLE_KEY`, `APBM_SCRATCH_SECRET_KEY` (the prefix plus `DB_URL`, `SUPABASE_URL`, `PUBLISHABLE_KEY`, `SECRET_KEY`), and `NEXT_PUBLIC_SUPABASE_URL`, used to refuse the shared DEV project;
  - from the process environment: `RLS_HARNESS_PREFIX`, `APBM_TARGET`, `APBM_PROJECT_REF`, `APBM_EVIDENCE_DIR`, and optionally `APBM_ALLOW_DESTRUCTIVE` or `APBM_FAULT_REHEARSAL`. `APBM_DIRECTOR_APPLY` is for DEV only.
- **Gotcha for Track 2:** `APBM_EVIDENCE_DIR` must sit under one of the APBM-003, APBM-007A or APBM-007B evidence folders listed in `scripts/rls-harness/lib/env.mjs:41`. A customer-feedback folder is refused unless evidence goes under one of those, or the list changes, which is a code change.

**6.2 Setting names for QA builds pointed at SCRATCH and a separate payment sandbox with a local listener**

Key: **D** identifies the database project · **P** payment setting · **L** supplied by the local listener.

| Setting | OwedBook | Account & Billing | Mark |
|---|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | required | required | **D** |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | required | required | **D** |
| `SUPABASE_SECRET_KEY` | required | required | **D** |
| `NEXT_PUBLIC_SITE_URL` | required | required | |
| `NEXT_PUBLIC_APP_ENV` | yes (`local` = 3000/3001; `local-proof` = 3100/3101) | yes, same | |
| `NEXT_PUBLIC_APBM_DATA_MODE` | must not be `mock` | n/a | |
| `STRIPE_SECRET_KEY` | n/a | required (test key) | **P** |
| `STRIPE_EXPECTED_ACCOUNT` | n/a | required | **P** |
| `STRIPE_PRICE_STORES` | n/a | required | **P** |
| `STRIPE_PORTAL_CONFIGURATION` | n/a | required | **P** |
| `STRIPE_WEBHOOK_SECRET` | n/a | required | **P**, **L** (the listener prints its own signing secret) |
| `APA_PROMOTION_CODES` | n/a | stays unset (ruling of 3 Dec) | **P** |
| `MAIL_ALLOWLIST` | yes | yes | |
| `MAIL_RECIPIENT_POLICY` | optional ("open" works on DEV only) | optional | |
| `INVITATION_TRANSPORT`, `INVITATION_EMAIL_FROM` | optional (default hosted) | n/a | |
| `RESEND_API_KEY` | only with dedicated invitation mail | only for billing notices | |
| `BILLING_EMAIL_FROM` | n/a | optional | |
| `NEXT_PUBLIC_SUPPORT_EMAIL` | optional | optional | |
| `NEXT_PUBLIC_TERMS_URL`, `NEXT_PUBLIC_PRIVACY_URL` | n/a | optional | |
| `ALLOW_SYNTHETIC_SUBSCRIPTIONS` | leave unset | leave unset | |
| `APBM_BUILD_REVISION`, `APBM_BUILD_ARTIFACT_ID` | build identity | build identity | |

`ALLOW_TEST_CLOCK` is read by scripts only (`scripts/apbm007b/fixture-clock.mjs`), not by either app.

Sources:
- the repository's own lists in `scripts/apbm007b/env-preflight.mjs:16-19` (Account & Billing);
- `src/instrumentation.ts:17-21` (OwedBook's required settings);
- `src/server/stripeClient.ts:14-26`, `src/server/pricing.ts:20` and `src/server/mailGuard.ts:13-20`.

## 7. Defects noticed and not repaired

| # | What | Where | Note |
|---|---|---|---|
| N-1 | The default production build (Turbopack) does not enforce the route-export rule; only `--webpack` does | Next 16.4.5 behaviour; the candidate passes `npm run build` | The repair satisfies both builders. Which command certifies the build is for the QA Lead |
| N-2 | The development request log and the trace file also print the cross-app handoff addresses with their query (`state`, `challenge`, `hint`, one-time `code`) | `/api/handoff/authorize`, `/api/handoff/callback` (both apps) | Not the confirmation query, so out of this order. The `code` is single-use and bound to a verifier held only by the destination. The same setting could take a second pattern, if ruled |
| N-3 | The walk stack's OwedBook `.next/dev/trace` holds 4 occurrences of already-used sign-in links from my hand-over check | `~/NEXTJS/CYBER_PHARMA/WALK_STACK/ob/.next/dev/trace` | Left as is: the walk stack is not to be changed. It goes away when the stack is rebuilt for the new commits |
| W-D1 | Quote expiry time basis | migration 0073 | Under adjudication; untouched |

Also checked, not a defect: the repositories' committed documents contain only placeholder values in the token position (`not-a-real-hash`, `QA_SECRET`, `QA_SYNTHETIC_SECRET`, `QAONLY_SYNTHETIC_UNUSABLE_TOKEN_00001`).

## Not done

- **No commit, push or Git mutation.**
- **No DEV, SCRATCH, alpha, payment sandbox, real email, cloud or dashboard access.**
- **No QA Executor file, container or port touched.**
- **The walk stack's data was left as it is.** Its apps were restarted unchanged.
- **The walk stack was not rebuilt.**

Deployment remains on hold. Q2 Track 2 and Gate D are not released. The QA Executor verifies before anything is committed.

## Glossary

| Term | Meaning |
|---|---|
| Candidate | The two bound commits under QA (`f2d1b4c`, `5d4c4fd`) |
| Working tree | The files on disk in a checkout, here with the uncommitted repairs |
| Route file | A file that defines a server address; Next restricts what it may export |
| Turbopack / webpack | The two build engines in Next 16; Turbopack is the default and webpack is chosen with `--webpack`; their route type checks differ |
| Confirmation query | The part of a sign-in link's address that carries its one-time secret |
| Request log | The line a server prints for each incoming request; Next prints it in development mode only |
| Trace file | `.next/dev/trace`, a timing file the development server writes, which also records request addresses |
| Measurement stack | My own short-lived local services (`walk-rw-*`) for these runs, now removed |
| Masked log | A saved server log with every query value replaced by `<masked>` |
