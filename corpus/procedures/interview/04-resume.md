# Interview, page 4: resuming, revisions, reopening

One section page of the interview procedure. The card [`../interview.md`](../interview.md) holds the steps and one line
per rule (ids `IV4.<k>` for this page); this page holds the full text. Read it when a step or a
rule of the card sends you here, once per run. "Section N" in the text names a section of the
former single file; the card's section table says which page holds it.

## 6. Resuming a half-finished interview

A new session - in this harness or another, on this machine or another -
that finds an in-progress record in `design/interview-record.md`:

1. Read `design/interview-record.md` whole.
2. Read the canvas from the record's `## Canvas` section (section 7); there
   is none when no canvas was drawn yet.
3. Greet the designer with a two-line recap of where things stand and
   continue from `## Open items`. Never re-ask a Settled fact; never re-run
   the naming or the delivery-shape question when the record already settles
   it.
4. Keep the cadence of section 5 from here on; the answer counter restarts
   at zero.

**A closed interview takes REVISIONS, not a reopen, for answers and small
corrections (#5286, maintainer ruling 1).** The answers of an open-questions
round of a later stage (`procedures/requirements.md` section 5, `procedures/specs.md`
section 7), and any later small correction of a settled decision, are
appended to the CLOSED record in its `## Revisions` section (writer contract
section 5): one revision entry per decision, a `change` (its `Changes:` line
naming the Settled fact or ledger line it changes) or an `add`, sourced
`user` for the designer's answer, with an `Affects:` line listing the documents whose content must
change. The record is not reopened and not re-closed, the Coverage Ledger is
not re-run (a revision that changes a ledger value overrides that line, the
latest revision winning), and the documents named in its `Affects:` line get a
revision of their own or, for a large change, a rewrite
(`procedures/requirements.md` section 5, step 5). The designer's "these answers
are right" is the ONE approval such a round needs.

**Reopening a closed interview** is kept for a change of SCOPE: the designer
asks to re-scope the product (a new capability area, a different product),
not to settle a few decisions. Then:

1. Write the record back to `## Status: in-progress`, keeping everything it
   had, with the new facts in Settled facts and one Exchange-log line per
   answer. FOLD the record's revisions into the body as you do (each
   revised decision written into its Settled fact or ledger line), and
   drop the `## Revisions` section.
2. Close it again with a fresh Coverage Ledger (section 8 step 3), updating
   the ledger lines the new facts touch.
3. **The approvals on a re-close.** A designer-requested re-scope runs the
   full close: the closing summary and approval 1, then approval 2. It is
   never ONE approval: that shortcut belongs to the revisions of an
   open-questions round above, which do not re-close anything.
4. The documents written from the old record are now stale: their input
   changed after them (`procedures/design/pipeline.json` names each
   document's inputs). They are rewritten from the new record by the
   requirement procedure. Staleness moves down the chain one step at a time,
   so work the design state out again after each rewrite group until nothing
   is stale.
