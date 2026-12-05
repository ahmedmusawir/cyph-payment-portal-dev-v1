# Production reproof findings

## T1-F-05 — Candidate Medium, long signup name overflows People

Production OwedBook accepted a synthetic signup name of 5,000 consecutive characters. The fixture then appeared in the People list with horizontal document overflow. Repeat with a 5,000-character unbroken name and inspect the linked pharmacy People view. The audit also displayed the long name. The captured dedicated invitation still sent with its inviter text capped. Subsequent variants shared the same list, so their overflow flags do not establish independent failures. See dedicated.jsonl.
## T1-F-04 — Candidate Low, C-5 expectation discrepancy

The production audit default view omitted the controlled payment-pending add fixture. The row appeared with system steps. Record with the isolated QA audit fixture and compare the default view and expanded view. The paid journey and applicability to a nonterminal unpaid add remain for adjudication.

T1-F-01, T1-F-02 and the dev handoff logging observation remain documented in the RW01 return. No repair was undertaken.
