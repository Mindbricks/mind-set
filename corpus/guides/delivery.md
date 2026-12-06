# Delivery discipline

Rules for taking a blueprint from the first write to a delivery you can stand behind. Each
one was learned the hard way on a real project, and the reason is given with the rule so
you can judge a case the rule does not name.

Use it with `../procedures/project-lifecycle.md` (the design half and the order of the
steps) and `../procedures/blueprint-authoring.md` (one service at a time: the card, with
one page per section under `../procedures/blueprint-authoring/`).

**This file is the card.** It holds the steps and every rule of the discipline as an id
(`DL<page>.<k>`), one line each. The full text, with the reason each rule was learned, is in
pages in `delivery/` next to this file: open one when a step or a rule needs its detail, once
per run.

| § | Page | Open it when |
|---|---|---|
| 1 | [`01-modules.md`](delivery/01-modules.md) | the project turns on the BFF, notifications or agentHub |
| 2 | [`02-parallel-authoring.md`](delivery/02-parallel-authoring.md) | several authors or lanes write one blueprint |
| 3 | [`03-checks-and-coverage.md`](delivery/03-checks-and-coverage.md) | the last service is written: cross-project checks, the coverage gate |
| 4 | [`04-ledger-and-waiting.md`](delivery/04-ledger-and-waiting.md) | after the last write: the warnings ledger; waits and fix loops |

## The steps

1. Give every module the project turns on a durable work item, every skipped one a reason (§1).
2. Author the services, in lanes above about five (§2); the BFF and notifications after them.
3. Run the whole-project checks. When design documents exist, run `mindset spec-coverage` before the report (§3).
   OpenAPPL requires only the blueprint. The design flow is strongly recommended for blueprint quality.
   Skip it only at the user's explicit request.
4. After the last blueprint write, keep the warnings ledger (§4).
5. Report honestly: built or not, verified or not, reds quoted (§4).

## Rules (id and one line; the page holds the full text)

### 1. Modules: [`01-modules.md`](delivery/01-modules.md)

- **DL1.1 No gate covers the modules**: each turned-on module gets a **real work item**, a skip its reason.
- **DL1.2 `bffService` before the notification wiring**; `agentHub` runs in parallel.
- **DL1.3 Wire `dataViewName` into every consuming API in the same pass** that writes the DataView.
- **DL1.4 Author only**: the compiler runs once for the whole project, after all authoring.

### 2. Parallel authoring: [`02-parallel-authoring.md`](delivery/02-parallel-authoring.md)

- **DL2.1 one writer per `services/<name>` subtree**; the shared surfaces have one author at a time.
- **DL2.2 each lane has its own scratch folder**; never read a file another lane wrote.
- **DL2.3 never read the whole blueprint into a lane**; the lane report lists writes, validation, diff, waits.
- **DL2.4 One source file per service, and an assembly script** that runs the validator and prints one line.
- **DL2.5 A pilot wave first**, then freeze the brief; never broadcast a rule change to running lanes.
- **DL2.6 Reviewers apply their own findings while their context is warm.**
- **DL2.7 Sizing a lane**: a spec over about 40 KB or 30 APIs is two lanes.
- **DL2.8 No single write above about 20k output tokens.**
- **DL2.9 Never resume an idle lane after the cache has expired**; a fresh agent from a hand-over file.
- **DL2.10 A fresh repair agent per round**, from a state file.
- **DL2.11 The orchestrator's brief** cites the corpus page for every project fact.

### 3. Checks, coverage: [`03-checks-and-coverage.md`](delivery/03-checks-and-coverage.md)

- **DL3.1 Every consumed topic has a producer.**
- **DL3.2 Every DataView has at least one consuming API**, wired with `dataViewName`.
- **DL3.3 Cross-service references and pattern providers** resolve in the blueprint or the `servicePlan`.
- **DL3.4 Run it before the report, not after**: run `mindset spec-coverage` when design documents exist. Plans and recollection are inadmissible.
- **DL3.5 recording the decision**: `--declare` with non-blank reason and decider; never for a gate error.
- **DL3.6 The gate checks that the target exists**, not that it is complete.

### 4. Ledger, waiting: [`04-ledger-and-waiting.md`](delivery/04-ledger-and-waiting.md)

- **DL4.1 after the last blueprint write**: group the semantic findings by code and count them.
- **DL4.2 fixed**, or **decided** with reason, decider, count, validator version and the code page's sentence.
- **DL4.3 Errors are never declinable.**
- **DL4.4 A decision is pinned to its count**; re-run after any later blueprint change.
- **DL4.5 Without a semantic validator**, say so and walk the review; `mindset validate` cannot stand in.
- **DL4.6 awaited**: writers later steps read are awaited; never end a turn on a parked wait.
- **DL4.7 A fix loop has a cap**: three attempts per service and failure class, then the user decides.
- **DL4.8 Report honestly**: built or not, verified or not, the reds quoted.
