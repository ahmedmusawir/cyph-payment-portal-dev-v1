# CUSTOMER_FEEDBACK_RWO_01 — work-order records

Repair of the findings from Coach's customer walkthrough of 1 December 2026, across OwedBook and Account & Billing. The same folder exists on the `customer-feedback-01` branch of both repositories; only `CANDIDATE_NOTE.md` differs between them.

| File | What it is |
|---|---|
| `CANDIDATE_NOTE.md` | This repository's candidate: verified main, patch fingerprint, product commit, what is not established |
| `SCOPE_AMENDMENT_AND_RULINGS.md` | The Director's scope amendment and every ruling, 2 and 3 December 2026 |
| `CONTRACT_NOTE_D15_INVITATION_EMAIL.md` | The exception to the one-link email rule for invitation emails (D-15) |
| `JOURNAL.md` | Campaign journal entries, append-only |
| `ENGINEERING_RETURNS.sha256` | Fingerprints of the three engineering return packages and the two applied patches |
| `CUSTOMER_FEEDBACK_RWO_01_GATE_D_SHEET.md` | The accepted Gate D sheet (QA Lead verdict revision 2, PASS WITH FOLLOW-UP), installed byte for byte, SHA-256 `d2688dfb2e58a5d956b1ef02c48579cc4500c0abff6769147e914723179c05ad` |

Engineering reports are in `agent_docs/RESPONSES/` (`response_2026-12-0*_cf-rwo01-*.md`, including the deployment bundle of 4 December and the closeout of 5 December); session logs are in `agent_docs/SESSIONS/session_2026-12-02.md` to `session_2026-12-05.md`. The return packages themselves are not in the repository. The DEV apply receipts for 0072–0074 are in OwedBook at `agent_docs/ACTIONS/APBM-007B-CYBER-PHARMA/EVIDENCE/apply/dev-apply-0072-0074/`.

**Status, 5 December 2026:** deployed to alpha (OwedBook `2c1ee17bacd5b8adb130997b50bf54288190acae`, Account & Billing `fabfaea11d73a418d010aa19c555dca3fd7677c4`, per the QA Lead's build-information reads). Gate D: **PASS WITH FOLLOW-UP**. The engineering closeout entry is the last one in `JOURNAL.md`. **Standing warning:** a plain OwedBook deploy clears the dedicated invitation settings until the deploy file carries them. Reapply the settings step after every OwedBook deploy and read the build information.
