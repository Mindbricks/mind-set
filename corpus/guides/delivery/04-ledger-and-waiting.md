# Delivery, page 4: the warnings ledger, waiting and background work

One section page of the delivery discipline guide. The card [`../delivery.md`](../delivery.md) holds the steps and one line
per rule (ids `DL4.<k>` for this page); this page holds the full text. Read it when a step or a
rule of the card sends you here, once per run. "Section N" in the text names a section of the
former single file (`delivery.md`); the card's section table says which page holds it.

## 5. The warnings ledger

Run it last: **after the last blueprint write**, with the validator you have. A clean run
taken before a fix round proves nothing about what shipped.

Why it is a gate and not a habit: the last validation of one delivery reported 16
warnings, and the same blueprint reported 43 the next morning. The 27 were not drift. They
were checks that had landed in the validator while the session ran, several written from
that session's own reports. Nineteen were undeclared reads across tenants at the level of
the whole application, and two of those were open to every authenticated user. Every one
was a **warning**, so `valid: true` and `errors: 0` were both true the whole time. A gate
keyed on severity passes a delivery like that. The ledger is keyed on whether each line was
**read**.

How to keep it (a plain file in the working folder, for example `design/warnings-ledger.md`):

1. Validate the whole blueprint with the semantic validator you have. Group the findings
   by code and count them.
2. Every code gets exactly one disposition: **fixed**, or **decided**: the reason it is
   correct, who decided, the count it was decided at, and the validator version it was
   decided under. A **decided** line also carries the **link to the page of its code** in
   [the validator code pages](../../openappl/guides/best-practices/validator-codes/index.md) and
   quotes the sentence of that page's "When it may stay" that applies. A code with no page is
   written `no page` and is decided from its message alone. A decision that the page
   contradicts is a defect, not a decision. A line reads: code, count, disposition, the page
   link (or `no page`), the reason with the quoted sentence, who decided, validator version.
3. **Errors are never declinable.**
4. A decision is pinned to its count. If the count of a decided code later grows, the line
   re-opens: those new instances are not the ones anybody looked at. A new validator
   version re-opens nothing by itself, but re-running the ledger after an upgrade is what
   finds the new checks.
5. Re-run it after any later blueprint change: an iteration can introduce a finding as
   easily as an upgrade can introduce a check
   ([Changing a delivered blueprint](../changing-a-blueprint.md)).
6. The closing report quotes the counts by code and each line's disposition, and names the
   declined gap rows of the coverage gate by name and reason.

Without a semantic validator, say so in the report and walk [the review](../review.md) over
the blueprint instead. `mindset validate` is structural only and cannot stand in.

## 6. Waiting and background work

- Writers and authoring tasks that later steps read are **awaited**.
- "Background" is a scheduling choice inside an active turn, not a promise from the host:
  delegated background tasks can be killed about ten minutes after the turn that started
  them. Do not end a turn on a parked wait.
- A repair round is a fresh agent started from a state file, not an agent kept waiting
  through the test run or the build (section 2, "Turns, idle lanes and repairs").
- A fix loop has a cap: three attempts per service and failure class, then the user
  decides. Repeating an identical attempt after an identical result is the most common
  wasted turn: change the input or stop.
- Report honestly: built or not, verified or not, the reds quoted and not summarised away,
  a deliberately skipped step named.
