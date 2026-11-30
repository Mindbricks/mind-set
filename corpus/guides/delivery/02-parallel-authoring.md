# Delivery, page 2: parallel authoring

One section page of the delivery discipline guide. The card [`../delivery.md`](../delivery.md) holds the steps and one line
per rule (ids `DL2.<k>` for this page); this page holds the full text. Read it when a step or a
rule of the card sends you here, once per run. "Section N" in the text names a section of the
former single file (`delivery.md`); the card's section table says which page holds it.

## 2. Parallel authoring

When several authors (or several agent lanes) write one blueprint at once:

- **one writer per `services/<name>` subtree.** Writes across subtrees do not conflict, so
  services can be authored in parallel;
- the **shared surfaces** (`projectSettings`, `authentication`, `integrations`, the
  platform modules that several services feed) are written by one author, one at a time;
- **each lane has its own scratch folder.** A shared scratch file was overwritten by a
  sibling lane (a probe result replaced by another lane's), and one lane read another
  lane's answer with no error. Name the folder after the lane and never read a file you
  did not write in this lane;
- never read the whole blueprint into a lane: read the paths the lane owns and the few
  shared paths it depends on;
- a lane's completion report lists what it wrote, the validation result, the open
  warnings, the completeness diff, the placeholder roles and the cross-service
  dependencies it still waits for.

### The lane method (the default above about five services)

Up to about five services, one session that writes one service at a time is the cheaper
way: lanes cost an orchestrator, a brief and an assembly step. Above that, use lanes, in
this shape:

- **One source file per service, and an assembly script.** Each lane writes only
  `blueprint-src/services/<name>.json` (split further when the lane is split, below); the
  orchestrator writes the root, `projectSettings` and `authentication`. An assembly script
  joins the files into `blueprint.json`. No lane edits the assembled file.
- **Structural validation runs inside the assembly, not as a turn.** The script runs
  `mindset validate` on what it assembled (`--json`) and prints one line: the error and
  warning counts, and the first error path when there is one. A lane that runs the
  validator by hand after every edit spends a full turn per run on a large context, and in
  the measured deliveries those runs found an error twice in 266. The semantic validator
  stays a deliberate step of its own.
- **A pilot wave first.** Start two or three lanes, read what they got wrong and add those
  lessons to the brief, then freeze the brief and start the rest. Do not broadcast a rule
  change to lanes that are already running: each one re-reads the brief and reworks what it
  wrote (one delivery broadcast a rule to 16 running lanes). A rule found later goes into
  the brief of the lanes not yet started and into a repair list for the finished ones.
- **The BFF and the notification lanes after the services** (section 1, "Order and
  wiring"): they read the services' DataView shapes and APIs.
- **Reviewers apply their own findings while their context is warm**, on the
  orchestrator's word, and the orchestrator relays the findings that cross into another
  lane's service. Handing findings back to an author that went idle costs a full re-read
  of that author's context.

### Sizing a lane

Split a service whose spec is over about 40 KB or about 30 APIs into two lanes: one for the
data objects and the read APIs, one for the write APIs and the library. Each writes its own
source file, and the assembly script joins them. One lane per big service is what put a
33-minute lane on the critical path of a delivery.

### Turns, idle lanes and repairs

An agent's prompt cache lives a few minutes (about five, on common providers). A request
that comes after it has expired pays for its whole context again.

- **No single write above about 20k output tokens.** A turn that writes 45-63k tokens (one
  generator file) runs longer than the cache lives, and the next request rewrites the whole
  context. Split a generator into files of that size: data objects, APIs, library.
- **Never resume an idle lane after the cache has expired.** Start a fresh agent with a
  hand-over file (what is done, what is open, the paths it owns) instead.
- **A fresh repair agent per round**, started from a state file (the failures, the fixes
  so far), never one kept waiting through a test run or a build.

### The orchestrator's brief

Every project fact the brief states (a role, a tenancy rule, a binding, a topic, an option
value) cites the corpus page and section it comes from. A fact the orchestrator cannot
cite is checked against the corpus before it goes in: one brief contradicted the
authorization chapter and cost eight test rewrites. The review checks the brief the same
way (the brief pass of the review skill).
