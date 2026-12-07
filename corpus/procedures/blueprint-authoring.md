# Blueprint authoring — core procedure

Harness-agnostic. Every step names the blueprint path it reads or edits. First draft
extracted from the Ada corpus (#4389); provenance and translation notes in
`../README.md`.

**Task shape.** You are given ONE service to author into the project blueprint:
its spec (the design document `design/service-spec-<serviceName>.md`), the
project context, and the current blueprint state. You design and write the
service's subtree in `blueprint.json`, validate it clean, and prove completeness
against the spec. The blueprint file is the single source of truth and the
validator is the judging side; you are the authoring side. Never fabricate a
validation result: run the validator and use its real output.

---

**This file is the card.** It holds the lane steps and every rule of the procedure as an
id (`BA<section>.<k>`) and one line. The full text of each section is a page of its own
in the folder `blueprint-authoring/` next to this file. Read the card fully once. Open a
section page when a step or a rule you are about to apply needs its detail (a shape, a
code, an example), and read each page at most once per run: never all of them up front.

| § | Page | Open it when |
|---|---|---|
| 1 | [`01-gather-context.md`](blueprint-authoring/01-gather-context.md) | you gather the context at the start |
| 2 | [`02-design-decisions.md`](blueprint-authoring/02-design-decisions.md) | you settle roles, objects, APIs, optional parts |
| 3 | [`03-editing.md`](blueprint-authoring/03-editing.md) | before the first write: how a write behaves |
| 4 | [`04-write-order.md`](blueprint-authoring/04-write-order.md) | you write the service root, an object or an API |
| 5 | [`05-api-shape.md`](blueprint-authoring/05-api-shape.md) | you write parameters, a data clause, a route, a where clause |
| 6 | [`06-value-sources.md`](blueprint-authoring/06-value-sources.md) | a stored value needs a source, or a required field 400s |
| 7 | [`07-validation-gotchas.md`](blueprint-authoring/07-validation-gotchas.md) | you write an enum, an action, a milestone, a topic |
| 8 | [`08-library-functions.md`](blueprint-authoring/08-library-functions.md) | you need a library function, a service file, a cron job |
| 9 | [`09-loop-and-gate.md`](blueprint-authoring/09-loop-and-gate.md) | you run the loop, the gates and the report |

## The lane steps

1. **Gather the context once** (§1): the spec, the current state of `services/<name>`,
   the pattern pages you will populate, each read once.
2. **Settle every design decision** (§2) from the spec before the first write, and record
   each deviation from the spec.
3. **Write in the order of §4**: the service root, each data object in one write, each
   API in one write, then library functions and the other items. Shape each API by §5 and
   give every stored value one source by §6.
4. **Loop per asset** (§9, steps 1-4): apply the asset as one edit, run
   `mindset validate blueprint.json`, fix every error at its path before the next. Where
   a lane writes per-service source files and an assembly script, the script runs this
   check and prints one line; it is not a turn of its own.
5. **Gate the service** (§9, steps 5-7): the module gate to zero errors, the mounted REST
   surface and its collisions, then the machine completeness diff.
6. **Report** (§9, step 8).

Size the lane before it starts: a service whose spec is over about 40 KB or about 30 APIs
is two lanes, and no single write is above about 20k output tokens
(`../guides/delivery.md`, section 2).

## Rules (id and one line; the page holds the full text)

### 1. Gather context: [`01-gather-context.md`](blueprint-authoring/01-gather-context.md)

- **BA1.1 Everything is local.** Reference is the corpus; project state is
  `blueprint.json` and `design/`.
- **BA1.2 Spec.** `design/service-spec-<serviceName>.md`.
- **BA1.3 Current state.** Read `services/<serviceName>` in `blueprint.json`; plan
  against what is there (absent, skeleton, half-built).
- **BA1.4 Ontology.** Read `openappl/spec/<Pattern>.brief.md` for each class once per run, and batch
  the sub-patterns you populate. Open the full page for unclear behaviour or validator code details;
  `DataMapItem` is `{ name, value }`.
- **BA1.5 MScript.** Read the syntax guide, query reference and cookbook once.
- **BA1.6 Style anchors.** Match the route casing of an existing service.
- **BA1.7 Library work.** Read the generated db helper names (data-layer chapter) and the
  event-bus topic rules first.
- **BA1.8 Anything unclear.** Search the corpus and read the hits. Never guess.

### 2. Design decisions: [`02-design-decisions.md`](blueprint-authoring/02-design-decisions.md)

- **BA2.1 Responsibility** in one sentence; answer every item from the spec first.
- **BA2.2 Roles** are real: the custom roles plus the built-ins (valid on every service,
  never listed in `roleItems[]`; multi-tenant: `saasAdmin` / `tenantAdmin` /
  `tenantUser`). A missing role is a recorded gap with a placeholder.
- **BA2.3 Data objects.** Project-unique, not reserved; never author `id`, `isActive`,
  `createdAt`, `updatedAt`, `recordVersion` or the tenant id; `sys_` is reserved.
- **BA2.4 APIs.** `crudType` is one of five (no `custom`), by what the API does to its
  primary object; a child insert is a `createCrudAction`.
- **BA2.5 Virtual objects** answer a computed record (`get` / `list`, no table); give the
  get its own `routePath` (`ROUTE_COLLISION`).
- **BA2.6 Removal.** Create + update + read needs a `delete` or an archive update
  (`CRUD_DELETE_ROUTE_ABSENT`).
- **BA2.7 Optional components** only when needed; AI agents under `agentHub/aiAgents`.
- **BA2.8 AgentHarness** only for an autonomous, skill-driven agent (nodejs); read its
  guide first.
- **BA2.9 Cross-service dependencies** are recorded; they do not gate build order.
- **BA2.10 The spec is a source, not law**: design what is right, record the deviation.
- **BA2.11 Named-item chapters are arrays**: find an item by its name, never its index.

### 3. Writing and editing: [`03-editing.md`](blueprint-authoring/03-editing.md)

- **BA3.1 Import/bootstrap boundary.** Bootstrap values survive narrow merges only
  (`auth-blueprint.md` section 4).
- **BA3.2 Edit at the JSON path, one concern at a time**; never rewrite from memory.
- **BA3.3 Named items** are written complete: a partial array loses members.
- **BA3.4 Lists are complete sets**: keep every member to add one; read back.
- **BA3.5 Seed rows** are identified by object and `matchBy` values.
- **BA3.6 Deactivating** is an explicit `null`.
- **BA3.7 Rename in place**, with every reference in the same edit.
- **BA3.8 Validate after every non-trivial edit**; an edit that leaves an error is not
  done.
- **BA3.9 Version control is the concurrency guard.**

### 4. Write order: [`04-write-order.md`](blueprint-authoring/04-write-order.md)

- **BA4.1 The target shape** is the map of one service, never one write; MScript values
  are `{ "js": "..." }`. Its comments carry facts (nested BusinessApi chapters,
  `httpLocation` on every parameter, flat `routePath`).
- **BA4.2 One bundled write per asset**, never the whole service, never per property.
- **BA4.3 Service root** first, minimal settings.
- **BA4.4 Each DataObject in one write**: `objectSettings` + the full `properties` array;
  at most one activation block per property; Enum `enumOptions` on `basicSettings`.
- **BA4.5 Each BusinessApi in one write**, only the sections it needs.
- **BA4.6 Library functions, hubs, edge controllers, subscriptions**: one write each.
- **BA4.7 Creation-stamped bootstrap**: keep the super-admin fields through narrow merges
  (`SUPERADMIN_PASSWORD_MISSING`).
- **BA4.8 Deactivating things**: omission never deactivates; an explicit `null`.
- **BA4.9 Exact section names**: an invented one is silently ignored.
- **BA4.10 Omit default-equal values**: an omitted property means its default; write
  what differs. Sections are not properties: an omitted section stays absent.
- **BA4.11 Shorthand input forms**: `"<name>[:<Type>][!][[]]"`, `ref`, and a crud API of
  only `crudType` + `dataObjectName`; the compiler's expand step and `mindset validate`
  read them as the long form, the file keeps what you wrote, each one is a validate note.

### 5. API shape: [`05-api-shape.md`](blueprint-authoring/05-api-shape.md)

- **BA5.1 `requestParameters[]`**: every caller input, never a session or static-join
  property; `:param` binds by itself; `dataExample` on Object parameters.
- **BA5.2 `dataClauseItems[]`**: every written column; create covers every NOT-NULL one,
  update lists only what it changes.
- **BA5.3 Read APIs and filters.** A list auto filter binds `this.filter_<prop>`; declare
  it only when the API decides how it applies. What `this` holds:
  `guides/business-apis/runtime-context.md`.
- **BA5.4 `listOptions`** needs `queryCache`; a `SortByItem` is `{ name, property, order }`.
- **BA5.5 Routes are explicit**: flat `routePath`, method from `crudType`, no double `/v1`.
- **BA5.6 Single-record selector**: a clause that addresses no row is refused on update
  and delete (`UPDATE_DELETE_WHERE_CLAUSE_UNADDRESSED`) and finds nothing on get.
- **BA5.7 Where-clause keys are columns** (`MSCRIPT_MQUERY_UNKNOWN_COLUMN`): check them first.
- **BA5.8 The cart campaign store** is platform-operator-only, reads included
  (`CART_CAMPAIGN_*`).
- **BA5.9 The resolved property set**: authored, injected and system columns.
- **BA5.10 `fullWhereClause` replaces, `additionalClauses` compose**: add the id yourself.

### 6. Value sources: [`06-value-sources.md`](blueprint-authoring/06-value-sources.md)

- **BA6.1 One source per value**, at the property level: caller, session, related row, or
  a per-API forced value (no request parameter for it).
- **BA6.2 Two `isRequired` gates**: when a server value 400s, remove the parameter.
- **BA6.3 `requirementCheck`** for a value required only under a condition.
- **BA6.4 Actor vs target FKs**: an actor-shaped user FK comes from the session.
- **BA6.5 Anti-patterns**: flipping `isRequired`, overridden inputs, two activation blocks.
- **BA6.6 Vocabulary**: block presence, not `basicSettings.source`.

### 7. Validation gotchas: [`07-validation-gotchas.md`](blueprint-authoring/07-validation-gotchas.md)

- **BA7.1 `onDeleteAction`** is required; `doNothing` keeps history; `setNull` needs an
  optional column.
- **BA7.2 `CompositeIndex.onDuplicate`**: four values.
- **BA7.3 `UpdateCrudAction.dataClause`** items are `{ dataProperty, dataValue }`.
- **BA7.4 Error statuses** are strings from a closed nine; 429 and 503 are retried.
- **BA7.5 `loginRequired`** on every API; `selectJoins` items are objects.
- **BA7.6 `credentialScopes`** only when users or tenants bring their own AI key.
- **BA7.7 Session guards**: `this.session &&` before a negative check.
- **BA7.8 Milestone ordering** is per crudType; the earliest milestone with the context.
- **BA7.9 Action vocabulary**: canonical store names; interservice vs external calls.
- **BA7.10 Every `ValidationAction` needs a `description`.**
- **BA7.11 Fully-parametric updates**: `contractOnly` parameters.
- **BA7.12 `FetchStatsAction` results**: normalize before arithmetic.
- **BA7.13 Topic slots**: produce bare, consume the wire topic.
- **BA7.14 Whose state a validation guards**: role, current row, or a fetched parent.
- **BA7.15 Internal-call-only APIs** use `throw404`.
- **BA7.16 Array appends** use `$add` / `$addIf` in the `UpdateCrudAction`, never read-then-write.
- **BA7.17 `FetchObjectAction.properties`** lists only the fields the API reads afterwards.

### 8. Library functions: [`08-library-functions.md`](blueprint-authoring/08-library-functions.md)

- **BA8.1 `LibModule` has three fields**: `moduleName`, `moduleBody`, `publishes`.
- **BA8.2 `moduleBody`** is real source per language; a missing body is a failing stub.
- **BA8.3 Node imports**: `dbLayer` first; pass `this` last; never guess helper names.
- **BA8.4 Design-time files are service files**, read with `LIB.serviceFiles.*`; private
  is not secret.
- **BA8.5 Scheduled library code is a service cron job** (`cronJobs/<name>`).

### 9. Loop and gate: [`09-loop-and-gate.md`](blueprint-authoring/09-loop-and-gate.md)

- **BA9.1 Per asset**: one edit, `mindset validate`, fix every error.
- **BA9.2 Module gate**: the semantic validator, when there is one, to zero errors.
- **BA9.3 Verify the mounted REST surface** from the blueprint before any build.
- **BA9.4 Route collisions**: trust a winner only when `specificityOrdered` is true.
- **BA9.5 Pattern routes** have no BusinessApi behind them: never author twins.
- **BA9.6 Machine completeness gate**: diff the spec inventory against the blueprint.
- **BA9.7 Report**: assets, validation, open warnings, gaps, placeholder roles, cross-service
  dependencies.
