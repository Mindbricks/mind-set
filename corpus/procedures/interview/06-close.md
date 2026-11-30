# Interview, page 6: closing, the session boundary, checklist

One section page of the interview procedure. The card [`../interview.md`](../interview.md) holds the steps and one line
per rule (ids `IV6.<k>` for this page); this page holds the full text. Read it when a step or a
rule of the card sends you here, once per run. "Section N" in the text names a section of the
former single file; the card's section table says which page holds it.

## 8. Closing - two explicit approvals

1. **Settle every item.** When every item of the playbook's section 9 has a
   real answer - from the designer, from inference, or from your declared
   decision - Open items is empty. A non-answer is not an answer: `unknown`,
   `TBD`, `not sure` and `pending`, bare or with `(assumed)`, never count.
   Decide each such item by the standard for this kind of
   product and state it as an assumption; `none` and `not applicable -
   <reason>` are decisions.
2. **Approval 1 - the interview is closed.** Present the closing summary
   (the playbook's section 12: the delivery shape, the traffic tier, the
   providers and accepted organization resources, and EVERY assumption) and
   ask whether it is complete and correct. Wait for an explicit yes. A
   correction goes back into the record and the summary is presented again.
3. **Write the closed record.** Only after that yes: `## Status: closed`,
   `## Open items` with `- (none)`, and `## Coverage Ledger` with every key
   of `requiredCoverageItems` in `procedures/design/pipeline.json`, each exactly
   once, as `- <key>: <value> (user|assumed)`. Check it yourself before the
   write: every key present, none twice, no non-answer, every source `user`
   or `assumed`. A key that fails is NOT put to the designer again: decide
   it, tell the designer the added assumptions in one sentence, and write
   again. Update the canvas a last time if the design moved.
4. **Confirm the stage moved.** Work the design state out again: the record
   is no longer owed, and the next owed document is
   `project-description-report`, whose input (`interview-record`) now exists.
5. **Approval 2 - proceed to requirement writing.** Ask, as its own
   question, whether to start writing the requirement documents now. Start
   (`procedures/requirements.md`) only after a second explicit yes. Approval 1 never
   counts as approval 2, and neither is inferred from a vague reply. A "not
   now" ends the interview here: the record stays closed and the next session
   continues from the requirement stage.

Never close preemptively, and never describe the internal machinery to the
designer ("next we write your project's documents") - ask in product terms.

## 9. After the close - a session boundary

Once the record is closed, suggest a fresh session (or a context compaction)
before the requirement documents. The interview's knowledge now lives in the
record and the canvas, not in the conversation, so the next stage loses
nothing and starts with a clean context. If the designer prefers to go on in
this session, go on.

## 10. Checklist

- [ ] Design state worked out from `design/`; the entry row of section 1
      chosen; changes by another session checked.
- [ ] Playbook, record shape and writer contract read before the first
      question.
- [ ] Name settled once, short name and full name together, in Settled facts.
- [ ] Delivery shape written into Settled facts as soon as it was answered.
- [ ] No credential taken, repeated or written anywhere.
- [ ] Record written right after naming, then at most every 5 answers, on
      every correction and before every pause or session end; a change by
      another session re-read and merged.
- [ ] Exchange log summarised, one line per answer (per topic when one
      message answers several); status on the heading line.
- [ ] Every designer role mapped to its platform role in Settled facts
      (playbook section 9, item 7).
- [ ] Canvas read at start, updated (merge) whenever the design moved.
- [ ] Approval 1 given explicitly; the record written `closed` with a
      complete Coverage Ledger (no `unknown` / `TBD` / `not sure` /
      `pending`).
- [ ] Approval 2 asked separately; requirement writing started only on an
      explicit yes.
- [ ] Session boundary suggested.
