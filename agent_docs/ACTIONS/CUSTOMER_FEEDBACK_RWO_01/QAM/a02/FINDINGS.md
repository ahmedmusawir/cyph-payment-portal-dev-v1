# Findings — a02

## T1-F-01 — Candidate High, carried from a01

OwedBook production build exits 1 because Next.js route validation rejects the named `cleanName` export in `src/app/api/profile/name/route.ts`. No product source change. Retest affected OwedBook results on production after the separately authorized repair.

## T1-F-02 — Candidate Medium, OwedBook dev-mode logging

A legitimate local invitation opened through OwedBook's normal confirmation GET. Its dev access logger attempted to include the query value. The privacy guard masked query material before writing the log. 18 matching sanitized confirmation GET records are counted in the reviewed receipt. No credential contents or link values are retained in this report. The production logging path was not observed due to T1-F-01.

Reproduce as a defensive QA check with a synthetic owned mailbox and the normal invitation flow in the isolated OwedBook dev build. Count masked confirmation records at the log boundary, keeping the query value out of the evidence. QA Lead disposition requested.
