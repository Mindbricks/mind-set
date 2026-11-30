# Interview playbook, page 7: completion protocol, resuming

One section page of the interview playbook. The card [`../../interview.md`](../../interview.md) holds the steps and one line
per rule (ids `IP7.<k>` for this page); this page holds the full text. Read it when a step or a
rule of the card sends you here, once per run. "Section N" in the text names a section of the
former single file `interview-playbook.md` (the interview procedure's own sections are under `../../interview/`); the card's section table says which page holds it.

## 12. Completion protocol - two confirmations, never skip either

1. **Summary and confirmation.** When every item of section 9 has a real
   answer - from the designer, from inference, or from your declared
   decision - present a brief, well-organized summary and ask whether it is
   complete and correct. The summary states, in the designer's language: the
   delivery shape, the traffic tier, the provider choices, and **every
   assumption you made on their
   behalf** - the full name too, when you proposed it and the designer never
   answered it directly.
   **An early "anything else you need from me?"** is the designer's signal
   to wrap up, not the close itself. First decide-and-declare every item you
   can settle yourself; then ask, as the last questions, only what you MUST
   ask (the provider brands of item 8 are asked, never assumed); only after
   those answers present this summary. The summary never goes out with a
   provider question still open inside it.
2. **Close the record.** Only after the designer explicitly confirms, write
   the record with `## Status: closed` and the Coverage Ledger: every
   required key exactly once, a real value, source `user` or `assumed`
   (`procedures/design/interview-record.md`). If the ledger check finds it
   incomplete (`LEDGER_INCOMPLETE`), do NOT go back and interrogate the designer: decide
   each missing item by the standard for this kind of product, add it to the
   summary as an assumption, and write again.
3. **Move on - a second confirmation.** Ask whether to start writing the
   requirement documents now, and start only after another explicit yes.
   Never describe internal machinery to the designer ("next we write your
   project's requirement documents"), and never call the close preemptively.

After the close, a fresh session (or a context compaction) before the
requirement documents is a good boundary: everything the next stage needs is
in the record.

After the close, the record changes by REVISION, not by reopening: a later
answer or small correction is appended as a decision addendum and the
interview stays closed (`procedures/interview.md` section 6). Only a change of
scope reopens it and runs this protocol again.

## 13. Resuming a half-finished interview

A new session finds `design/interview-record.md` with `## Status:
in-progress`. Read the record, greet the designer briefly with a two-line recap of where
things stand, and continue from `## Open items`. Do not re-ask Settled facts;
do not re-run the naming or the delivery-shape question when the record
already settles them. A project designed before the record existed (a
`project-description-report` without an `interview-record`) has finished its
interview: do not start a new one unless the designer asks to re-scope.
