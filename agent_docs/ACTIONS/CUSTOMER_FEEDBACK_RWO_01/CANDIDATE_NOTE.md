# Candidate note: CUSTOMER_FEEDBACK_RWO_01 — Account & Billing (cyph-payment-portal-dev-v1)

**Recorded:** 3 December 2026 by the Engineer (Claudy). The Director commits this file.

| Item | Value |
|---|---|
| Repository | Account & Billing (cyph-payment-portal-dev-v1) |
| Branch | `customer-feedback-01` (local; not pushed when recorded) |
| Cut from verified `main` | `c7d0314a4e2318477a65310a02189b8ced2e2513` |
| Patch applied | `account-billing_customer-feedback-01_r03.patch` |
| Patch SHA-256 | `6d4f681e4929e23d7f2ef1073ae1b3490f070c75d385f2ae00842b354779473b` |
| Product commit | `3665efa7691b57ae1d7c321496f42bb312eadad3` (27 paths changed against `main`) |
| Final candidate SHA | **The records commit that adds this file.** Its SHA is taken by the Director after that commit (`git rev-parse HEAD`); it is not written here, because a file cannot contain the SHA of the commit that adds it |
| Paired repository | OwedBook (cyph-v1-dev), product commit `513c9bb6ab1ee139335ca6df96dc3955153a7851` |

**Check made by the Engineer (read-only):** every file the patch changes was compared, as committed in the product commit, with the patched file of engineering return 03 (SHA-256 per file): 27 of 27 identical, and the commit changes exactly those 27 paths.

**Order that matters when this is ever deployed:** OwedBook migration 0073 must be on the database before the Account & Billing repair takes traffic. Migrations 0072 to 0074 live in OwedBook.

## Not established

- No browser run of either app; no keyboard or screen-reader check.
- No provider-backed journey: no real checkout, paid add, removal or undo through the payment provider. One real paid add remains required before release.
- No real email sent.
- Nothing applied to DEV or SCRATCH. Migrations 0072 to 0074 were rehearsed only on a disposable local database (93 of 93 checks, database-level).
- The revision running on alpha is unverified.
- Deployment is on hold. Q2 and Gate D are not released. Only a certified `qa/` branch may merge to `main`.

## Where the rest is

`agent_docs/ACTIONS/CUSTOMER_FEEDBACK_RWO_01/`: rulings, the D-15 contract note, journal, fingerprints. Engineering reports: `agent_docs/RESPONSES/response_2026-12-0*_cf-rwo01-*.md`.
