# Project settings, page 4: verification and hand-back

One section page of the project settings guide. The card [`../project-settings.md`](../project-settings.md) holds the steps and one line
per rule (ids `PS4.<k>` for this page); this page holds the full text. Read it when a step or a
rule of the card sends you here, once per run. "Section N" in the text names a section of the
former single file (`project-settings.md`); the card's section table says which page holds it.

## 6. Verification and hand-back

- **Machine completeness: never claim, always diff.** Replay the needs inventory against
  the blueprint: every provider bullet has its entry in the right array, every skip or
  defer row carries its reason. Every row ends in exactly one of three states: **bound**,
  **intentionally skipped**, **reported unbound**. There is no fourth.
- **A bound row carries its authorship: bound by you, or adopted.** The diff asks whether
  an entry exists, and an entry someone else wrote satisfies it exactly as one you wrote
  does. "Bound" and "bound by me, against this spec" are different answers and only the
  second is evidence.
- **Hand the placeholders back before the services are written.** A provider bound with
  `ENTER_CREDENTIAL` is bound for the diff but unconfigured for real operations. Tell the
  user plainly which providers you authored, which secret keys each is waiting for, and what
  the running service will do until they arrive (mail to the sink, bucket to the built-in
  store, payment to a mock where the compiler has one; AI stays unconfigured without a
  real key). Ask whether they want to supply the keys now. "Later" is a good answer and
  does not block independent authoring, but the list goes into the hand-over so the next
  session can ask again. What is not acceptable is going quiet: never collect a secret in
  conversation and write it yourself, and never let a placeholder reach the closing report
  as the first time the user hears about it.

### Report

- core settings applied (field, path, old and new), and settings verified already correct;
- providers **authored** (family, brand, entry name; which keys are placeholders);
- families found **already applied and adopted**: what was there, that it matched, and
  that you did not author it. Name them even when adoption was uneventful;
- families found **diverging**, with both shapes and the user's decision (or that you are
  still waiting for one);
- families left **unbound** and why, and which specs refer to each (the input of the hold
  conversation);
- service-scoped copies deferred to the service lane;
- assumptions (defaulted brands) and open items from `## Decision Rationale`.
