# Delivery, page 1: the modules a delivery loses

One section page of the delivery discipline guide. The card [`../delivery.md`](../delivery.md) holds the steps and one line
per rule (ids `DL1.<k>` for this page); this page holds the full text. Read it when a step or a
rule of the card sends you here, once per run. "Section N" in the text names a section of the
former single file (`delivery.md`); the card's section table says which page holds it.

## 1. The modules a delivery loses

A blueprint has two kinds of parts: **services** (`services[]`, each with data objects and
APIs) and **modules** that are not services: `bffService`, the notification wiring
(`notificationService`) and `agentHub`. A service-level completeness gate
(`blueprint-authoring.md` section 9, `blueprint-authoring/09-loop-and-gate.md`) covers the services. **No gate covers the modules**,
and each one is small enough to look like something you can slip in between two bigger
jobs.

That is how two delivered projects lost their BFF:

- once because no lane owned `bff-spec`;
- once because the author announced it would write the BFF, dry-ran the first DataView
  clean, moved to the next module on the very next step, and never came back.

Neither run had a durable plan to return to: the intention lived in one sentence of prose
and did not survive the switch of context.

So, for each module the project turns on (`hasBff`, `hasNotifications`, `hasAgentHub` of
`project-basic-setup`):

- give it a **real work item**: a lane of its own, or a line in whatever durable checklist
  the session keeps (a task list file, the hand-over). A sentence in the conversation is
  not a plan;
- a module that is switched **off** is skipped on purpose: write the skip and the reason
  into the same checklist, so a later reader can tell a deliberate skip from a lost module;
- run the coverage gate of section 4 before you report: it reads the blueprint, not the
  plan.

### Order and wiring

- `bffService` before the notification wiring: notification payload views refer to
  DataView shapes.
- Wire `dataViewName` into **every consuming API in the same pass** that writes the
  DataView, not as a later rebuild once the BFF exists. A DataView nothing consumes is dead
  weight, and a service written earlier had to be rebuilt once the BFF wired its API.
- `agentHub` has no dependency and runs in parallel with the other two.
- Author only: the compiler is run once for the whole project after all authoring
  (`../procedures/project-lifecycle.md`), never between a service and its modules.
