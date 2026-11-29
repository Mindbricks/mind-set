# Blueprint authoring, section 2: Resolve design decisions

One section page of the blueprint authoring procedure. The card
[`../blueprint-authoring.md`](../blueprint-authoring.md) holds the lane steps and one line
per rule (ids `BA2.<k>` for this page); this page holds the full text. Read it when a
step or a rule of the card sends you here, once per run. "Section N" and "§N" in the text
name the other section pages of this folder (`0N-*.md`).

## 2. Resolve design decisions (checklist)

Answer ALL of these from the spec before writing anything:

- **Responsibility** — one sentence.
- **Roles** — which roles interact and what may each do. Roles must be REAL:
  the union of the project's custom roles (`authentication/accessControl/
  roleSettings`) and the built-ins (single-tenant: `superAdmin`, `admin`,
  `user`; multi-tenant: plus the tenant-level set). If the spec needs a role
  that does not exist, do NOT invent it on API auth lines — record the gap
  explicitly ("custom role X must be added to roleSettings before this
  service is applied; mapped to `user` as placeholder") and use the
  placeholder. Two misconceptions that keep recurring: an EMPTY
  `roleSettings.roleItems[]` does NOT mean the project has no roles — the
  built-ins are never listed there and are always available; and built-in
  roles are valid on EVERY service's `checkRoles`/`absoluteRoles`, not just
  the auth service (auth issues the tokens; every service validates them).
  The failure mode that makes invented roles dangerous: the validator
  accepts any string in a role array, but no user carries that role, so at
  runtime the gate matches zero users — a silent no-op, not an error. In
  multi-tenant projects `admin`/`user` are the WRONG vocabulary — use
  `saasAdmin`/`tenantAdmin` and `tenantUser`.
- **Data objects** — for each: globally-unique name (check against the whole
  project in `blueprint.json`), purpose, properties with
  types and modifiers, relations, indexes, tenant scope. Never use reserved
  names (`user`, `tenant`, `userGroup`, `userGroupMember`, `session`); never
  define `id`, `isActive`, `createdAt`, `updatedAt`, `recordVersion`
  (auto-added; snake_case variants rejected too); never author the tenant id
  property (injected). Response-like property names, including `status`,
  are legitimate domain properties; no validator warning is added merely
  for such a name. Only DataObject names `data`, `paging`, and `_type`
  (case-insensitive) collide with the current success-body envelope and
  are validation errors. Transport metadata names such as `status` and
  `statusCode` are valid DataObject names as well. The **`sys_` name prefix** is
  reserved for the objects the business-pattern injectors synthesize.
- **APIs** — for each: name, `crudType`, route, auth, where/data clauses,
  select joins, actions, whether an API event is raised. `crudType` is one of
  exactly five: `create` / `get` / `list` / `update` / `delete` — there is NO
  `custom`. Verb-on-resource APIs map to one of the five by what they do to
  the primary object (mutate one row -> `update`; insert a row -> `create`);
  the verb lives in the route. An API that both mutates its primary record
  AND creates a child record (`recordDownload` bumping a counter and
  inserting a metric row) is an `update` on the primary object — the child
  insert is a `createCrudAction` in its workflow, never a second crudType.
  An API whose job is to COMPUTE and return a record that is no row of any
  table (a permission decision `{allowed, reason}`, a price quote, a report
  line) is a `get` (one record) or `list` (rows) on a VIRTUAL data object:
  declare the response shape as an object with
  `objectSettings.basicSettings.virtual: true` and its properties, never a
  throwaway table and never a coincidentally compatible real object (#4727).
  A virtual object stores nothing (no table, model, db layer, index or
  seed); its api's main operation reads nothing and starts from `{}` (get,
  no id route parameter - so give it its own `routePath` whenever the object
  also has a default-routed list, or both take the bare resource path:
  `ROUTE_COLLISION` error) or `[]` (list), and the api's own actions build the
  answer: `addToResponseActions` / a functionCall on a get, a
  `listMapActions` entry with `replacesResult: true` in
  `afterMainListOperation` on a list. create/update/delete apis, relations,
  crud / fetch actions, views and seeds pointing at it, and storage features
  on it (checkout, ledger, membership, projections, geo) are validation
  ERRORS.
  An object you give a create AND an update AND a read to is one somebody
  ADMINISTERS, so decide its removal explicitly: author the `delete` (with
  `useSoftDelete`, the default, it archives rather than destroys) or author
  the archive as an update api that sets a retirement column. Leaving both
  out means rows the API can create and nothing it has can remove — every
  re-run grows the store permanently — and validation says so with
  `CRUD_DELETE_ROUTE_ABSENT` (#4855). Append-only by design is fine; silent
  is not.
- **Optional components** — library functions, realtime hubs, buckets
  (DbBucket small/transactional vs RemoteBucket large/CDN), event
  subscriptions, edge controllers — only those actually needed. New AI agents
  are designed under `agentHub/aiAgents`, never under `services/<svc>/aiAgents`.
- **AgentHarness (a long-running sandboxed agent, designed under
  `agentHub/harnesses[]`)** — only when the spec asks for an autonomous,
  skill-driven agent that keeps a working directory (not for chat or short
  tool-calling, which stay `aiAgents`). In this repo "harness" also means
  the Claude Code customer harness you run in; the AgentHarness is a RUNTIME
  pattern of the generated project. Needs a nodejs project. Set `runtime`
  (`dsh` default, `goose`, `codex`, `claude-code`, `opencode`), a `modelSettings.providerName`
  whose API shape the runtime speaks (a `custom` provider takes `apiFormat`
  `openai` or `anthropic`), skills and documents as paths under
  `harness/<name>/skills|docs|scripts/` that you first add as private
  agentHub service files (service `agentHub`; an
  entry naming no uploaded file is an error), and a tool list. A Kafka trigger runs
  as the M2M service identity: list only `m2mTools` (APIs that allow M2M)
  plus `webTools`, and give a multi-tenant project a `tenantId` MScript.
  Plugins must be pinned and are listed, not yet installed. Read
  `guides/composition/agent-harness.md` before authoring one.
- **Cross-service dependencies** — every other service referenced via
  relations, joins, or calls; record them, but they no longer gate WHEN a
  service builds — every domain service is authored and validated, then
  built together with the platform modules in one wave
  (`project-lifecycle.md` Phase 4.5), regardless of which services reference
  which.

**The spec is a SOURCE, not law.** You are doing the real design work; the
spec carries the intent. When the spec is wrong — an impossible shape, a
validation contradiction, a broken relation, a misused pattern — resolve it:
design what is right, and record the deviation (what the spec said, what you
did, why) in your completion report and the session handoff. Never implement
a known error to stay "faithful", and never stall waiting for a spec fix;
only a genuine re-scoping question goes back to the user.

**Named-item chapters are ARRAYS.** In `blueprint.json`, `services`,
`businessLogic`, `dataObjects`, `properties` and friends are arrays of named
items; an item's name is its `_name` when present, else the name in its basic
settings (`basicSettings.name`, `basics.apiOptions.name`,
`serviceSettings.serviceBasics.name`). Find and edit an item by that name,
never by its array index, and never rewrite a chapter as a keyed object. The
target-shape examples below show keyed objects only to keep them short.
