# Blueprint authoring, section 1: Gather context

One section page of the blueprint authoring procedure. The card
[`../blueprint-authoring.md`](../blueprint-authoring.md) holds the lane steps and one line
per rule (ids `BA1.<k>` for this page); this page holds the full text. Read it when a
step or a rule of the card sends you here, once per run. "Section N" and "§N" in the text
name the other section pages of this folder (`0N-*.md`).

## 1. Gather context (once per run)

- **Everything is local.** Reference content is the corpus (`openappl/`,
  `procedures/`, `guides/`, `openappl.json`); project state is
  `blueprint.json` and the design documents under `design/`.
- **Spec:** read `design/service-spec-<serviceName>.md`.
- **Current state:** list `services` in `blueprint.json` (the project fields
  `codename` and `projectSettings.basicSettings` hold the header facts), then
  read the subtree
  at `services/<serviceName>` — the service may be absent, a default skeleton,
  or half-built from an earlier session. Plan against what is actually there.
- **Ontology:** for a class you are about to create or change, start at
  `openappl/spec/<Pattern>.brief.md` and use `openappl.json` for exact schema details. Follow the
  link to the full page for unclear behaviour or validator code details. Read each class ONCE
  per run and reuse it. Root docs do NOT expand referenced types: batch the
  sub-patterns you will populate —
  - DataObject family: `ObjectSettings`, `ObjectBasicSettings`,
    `ObjectAuthorization`, `DataProperty`, `PropertyBasicSettings`,
    `PropertyIndexSettings`, plus the activation blocks used
    (`PropertyRelation`, `PropertyStaticJoin`, `PropertySessionSettings`),
    plus `CompositeIndex` / `MembershipSettings` when used.
  - BusinessApi family: `ApiOptions`, `ApiAuthOptions`, `ApiRestSettings`,
    `BusinessApiParameter`, `BusinessApiActionStore`, `BusinessWorkflow`, plus
    per-API-type sections (`WhereClauseSettings`, `SelectClauseSettings`,
    `ListOptions`, `PaginationOptions`, `GetOptions`, `DeleteOptions`), plus
    each action class used (`ValidationAction`, `FetchObjectAction`,
    `CreateCrudAction`, `UpdateCrudAction`, `DeleteCrudAction`,
    `FunctionCallAction`, `ApiCallAction`, `InterserviceCallAction`,
    `PublishEventAction`, `SendMailAction`, `LoopAction`, `ParallelAction`).
    Do NOT rely on `BusinessApiActionStore` for action field names.
  - Do NOT fetch `DataMapItem` — the shape is authoritative: an array of
    `{ name, value }` where `value` is an MScript expression.
- **MScript:** when the spec uses expressions, read the MScript guides
  (`guides/mscript/`: syntax, query reference, cookbook) once and reuse them.
- **Style anchors:** read the routes of one existing service in the blueprint
  to match established route casing/pluralization before inventing new routes.
- **Library work:** read the generated db helpers in the data-layer chapter
  (`openappl/compiler/04-data-layer.md`) before writing any
  library function (the generated helper names derive from data-object names);
  derive the topic names with `openappl/compiler/07-event-bus.md` when
  publishing events; coding references are in the corpus (`guides/`).
- **Anything unclear:** search the corpus (`openappl/`, `procedures/`,
  `guides/`, `openappl.json`) for a known term and read the hits in full.
  Never guess.
