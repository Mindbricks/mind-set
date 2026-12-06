# Blueprint authoring, section 7: Validation gotchas

One section page of the blueprint authoring procedure. The card
[`../blueprint-authoring.md`](../blueprint-authoring.md) holds the lane steps and one line
per rule (ids `BA7.<k>` for this page); this page holds the full text. Read it when a
step or a rule of the card sends you here, once per run. "Section N" and "§N" in the text
name the other section pages of this folder (`0N-*.md`).

## 7. Validation gotchas (cheap to read, expensive to relearn)

Enum values and shapes that cost a full round-trip when wrong:

- `relationSettings.onDeleteAction` (FLAT on `PropertyRelation` — there is no
  `configuration` wrapper) has FOUR values, and it is REQUIRED: there is no
  schema default, so an omitted one is `REQUIRED_FIELD_MISSING`. This is a
  DESIGN decision no validator can make for you — the wrong one is silently
  wrong. What happens to THIS row when the referenced parent row is deleted:
  - `doDelete` — this row is PART OF the parent and is meaningless without it
    (an order item of an order, a ticket of an event).
  - `setNull` — the pointer may go empty and the row stays meaningful. Set
    `basicSettings.isRequired: false` (or omit it: an omitted `isRequired`
    means a nullable column): on a NOT-NULL column (`isRequired: true`) it is
    unimplementable and REJECTED with `RELATION_SETNULL_ON_REQUIRED_FK`.
  - `restrict` — this row must keep naming the parent, and the parent must not
    be deletable while it does.
  - `doNothing` — this row keeps naming the parent, the parent may still be
    deleted, and this row survives unchanged. Rows are soft-deleted, so the
    kept reference still resolves, to an archived parent. **This is the right
    answer for every history-preserving reference** — a sold ticket naming its
    buyer, an audit row naming its actor, a commercial line naming a product
    that lives in ANOTHER service — and it is the one lanes miss.
  The lawful answers on a REQUIRED FK are `doDelete`, `restrict`, `doNothing`.
- `CompositeIndex.onDuplicate`: `throwError` | `doInsert` | `stopOperation` |
  `doUpdate`.
- `UpdateCrudAction.dataClause` items are `{ dataProperty, dataValue }` — a
  DIFFERENT shape from the `{ name, value }` DataMapItem arrays; mixed up, the
  validator accepts it and the generated code writes nothing.
- `ValidationAction.errorStatus` and every ErrorStatus field: a STRING
  (`"403"`), not a number — and the vocabulary is CLOSED, exactly nine:
  `"400"` | `"401"` | `"403"` | `"404"` | `"409"` | `"422"` | `"429"` |
  `"500"` | `"503"`. `"429"` is a rate-limit or quota refusal that clears
  with time (answered as `TOO_MANY_REQUESTS`); `"503"` is a dependency that
  is down right now (answered as `SERVICE_UNAVAILABLE`, the authored message
  kept). Callers RETRY both, so never use either for a permanent refusal.
  There is no `402`: map a payment-required case to `"402"`'s nearest lawful
  neighbour (`"422"`).
- `ApiAuthOptions.loginRequired` is required on every API.
- `SelectClauseSettings.selectJoins` items are SelectJoin OBJECTS
  (`joinName`, `joinedDataObject`, `properties`, `selector?`), not strings;
  `selector` is `mainKey->joinedKey` (`buyerId->id`) — be explicit when
  multiple relations exist.
- `AiProvider.credentialScopes` (tenant / user keys, "BYOK"): `tenant` and
  `user` are `off` | `optional` | `required`, `costPolicy` is `ownerPays`
  (default) | `saasPays`. `tenant` other than `off` in a single-tenant project
  is an error; any scope on `google`, `azure-openai`, `bedrock`, `ollama` or
  `mock` is an error; `fal` and `custom` warn (no live check, keys stored
  `unverified`). A `required` scope makes the entry's own `apiKey` optional,
  `optional` does not. Leave the block out (or all `off`) unless the spec asks
  for end users or tenants to bring their own AI key; the frontend then needs
  a key screen on `/my-provider-credentials` and must handle the 428
  `AI_PROVIDER_CREDENTIAL_REQUIRED` code. A Kafka- or cron-triggered caller
  has no user level: never bind one to a key-less `user: required` entry.
  The `resource` block (`mode`, `dataObject`, `idFrom`, `managers`, `users`,
  `budget.dailyCostCeilingUsd`) gives a workspace record its own key: the
  object needs a complete `membershipSettings` (and in a multi-tenant project
  must be tenant-level), `idFrom` is a plain `params.` / `session.` path, and
  cron or system callers skip the level. A workspace is never a tenant.
  nodejs services only. The runtime side is in `pitfalls.md` section 7.
- When in doubt about an enum, fetch the referenced-type ontology — cheaper
  than a retry.

**Session guards on anonymous-capable APIs.** Any MScript reading
`this.session.<field>` on an API that can run anonymously must short-circuit
on `this.session` FIRST. Optional chaining is NOT enough for negative checks:
`this.session?.role !== 'admin'` is TRUE for no-session-at-all — inverted
logic. Right: `this.session && this.session.role !== 'admin'`. Equality
checks (`this.session?.role === 'admin'`) are safe with optional chaining
alone. Same rule for `this.params`/`this.headers`.

**Milestone ordering** (verified against the live workflow ontology): the
single-record chain fires `afterStartBusinessApi -> afterCheckParameters ->
afterCheckBasicAuth -> afterBuildWhereClause -> afterFetchInstance ->
afterCheckInstance -> afterBuildDataClause -> afterMain<Crud>Operation ->
afterBuildOutput -> afterSendResponse -> afterApiEvent` — `afterFetchInstance`
(record loaded into `this.<dataName>`) comes BEFORE `afterCheckInstance`
(existence/ownership checks on it). Milestones are PER-CRUDTYPE: `create`
has no fetch/check-instance stages, `get` has `afterCheckInstance` but no
`afterFetchInstance`, `get`/`list` have no dataClause stage — an action
wired onto a milestone the crudType does not have simply never runs,
silently; check the `<Crud>BusinessWorkflow` ontology when unsure.
Pick the EARLIEST milestone that has the context the action needs: a
validation reading only input (`this.body/params/session`) belongs at
`afterCheckParameters`; one reading the loaded record
(`this.<dataName>.*`) MUST be at `afterFetchInstance` or later — earlier,
the record is undefined and the API 500s. Cross-field input validation at
`afterMain<Crud>Operation` is the classic misplacement — by then the row is
committed and there is no rollback (the workflow is NOT a transaction; see
the BusinessWorkflow ontology's failure semantics). `afterSendResponse` and
`afterApiEvent` are SUCCESS-ONLY — never place failure cleanup there.

**Action vocabulary.** Action types are the canonical store names —
`validationActions`, `fetchObjectActions`, `createCrudActions`,
`updateCrudActions`, `deleteCrudActions`, `functionCallActions`,
`apiCallActions`, `interserviceCallActions`, `publishEventActions`,
`sendMailActions`, `addToContextActions`, `loopActions`, `parallelActions`.
There is no `PostAction`/`PreAction`/`CustomAction`. Three choices that get
made wrong: (a) a call between the project's own services is an
`interserviceCallAction` (auto-discovered, M2M-signed); `apiCallAction` is
for EXTERNAL third-party HTTP only. (b) `InterserviceCallAction.
forwardCallerToken: true` runs the downstream API under the inbound
caller's identity (session/role/ownership checks apply — a checkout calling
`createOrder` should run as the buyer); the default `false` runs it as a
service-to-service call (right for cron/audit chains) — and `true` is only
meaningful when the parent API has `loginRequired: true`. (c)
`AddToContextAction` takes a `context` array of `{ contextName,
contextValue }` entries, each binding `this.<contextName>` — there is no
`value`/`contextPropertyName` field on it.

**Every `ValidationAction` REQUIRES a `description`** (verified live — its
absence is a validation error the guide previously did not mention).

**Fully-parametric update APIs (params carried for a LIB action, no
dataClause) hit a validator catch-22**: empty `dataClauseItems` is refused
(`UPDATE_WRITES_NOTHING`) while adding entries is refused when the columns
are `allowUpdate: false`. The escape is `contractOnly: true` on those
parameters — the wire contract and `this.<param>` reads are unchanged, the
parameter just stops implying a column write. The BusinessApiParameter doc
blesses exactly this: `contractOnly` is the sanctioned idiom for parameters an
action (LIB) consumes while the API writes no column from them. Do not set it
on a parameter that should be stored or select the row.

**`FetchStatsAction` result shape is undocumented** (plain number vs
`{ count: n }` varies by stat type) — normalize through an
`AddToContextAction` before any arithmetic or comparison reads it.

**Topic slots: one produce rule, one consume rule** (fw #4606). Four slots
name a Kafka topic and they do NOT all take the same string. The rule that
matters is which SIDE the slot is on:

| slot | side | what to write |
|---|---|---|
| `PublishEventAction.topic` | produce | the topic BARE. The publish door prefixes the project codename, so authoring the fully-prefixed name double-prefixes it. |
| `controllers.kafkaSettings.requestTopicName` | consume (request channel) | the topic your caller publishes to. Its producer is the caller — the mcpbff, an external system, a peer project — so the project is never asked to produce it, and leaving it unset derives `<serviceCodename>-<resource>-<action>-request`. `requestTopicNames` (#4726) lists ADDITIONAL topics for the same api, written the same way: one api, one handler, every topic subscribed - do not author one near-identical api per topic. |
| `eventNotifications[].eventDataSettings.channel` | consume | the WIRE topic of the event you are subscribing to. |
| a `KafkaController` / edge kafka trigger bound to an existing event | consume | same as `channel`. |

On the CONSUME side the project codename is the only optional part: the
subscribe door prefixes `<projectCodename>-` when the rest of the string
names a topic the project actually produces, so
`billing-service-subscription-created` and
`<codename>-billing-service-subscription-created` both resolve. Nothing after
the codename is optional, and that is where the mistake lives: a framework
event's wire name is `<projectCodename>-<serviceName>-service-<event>`, so
writing just `<event>` binds a topic nobody publishes. Derive the wire name
from the producing service in the blueprint with the event-bus rules
(`openappl/compiler/07-event-bus.md`) rather than composing it by feel: route
events exist only for the apis that set `raiseApiEvent`, and explicit
`PublishEventAction`s publish their own topics.

A consumed topic no service of the project produces is reported at design
time (`KAFKA_TOPIC_UNKNOWN_PRODUCER` / `KAFKA_TOPIC_NO_PRODUCER`), EXCEPT on
the request-channel slot above, whose producer is outside the project by
design.

**Whose state does the validation guard?** Classify every ValidationAction:
- caller's ROLE only -> no script at all; declarative
  `authOptions.absoluteRoles` / `checkRoles`;
- the CURRENT row's column -> script reads `this.<dataName>.<field>` at
  `afterFetchInstance`, no fetch needed;
- the PARENT's state or the caller's rights ON the parent -> a
  `FetchObjectAction` at `afterFetchInstance` loading the parent into
  `this.<contextPropertyName>`, SEQUENCED BEFORE the validation that reads it.
  The classic bug is passing the child to a helper that expects the parent —
  case (c) accidentally written as case (b). When a `LIB.<helper>` is
  involved, check its signature under `library/functions/<name>` first.

**Internal-call-only APIs cannot use `onNotFound: complete`**
(`API_ONNOTFOUND_TRANSPORT_UNSUPPORTED`) — use `throw404` and let the
caller's failure log carry the miss.

**An array append is an `$add` / `$addIf`, not a read then a write.** An
`UpdateCrudAction` that adds to an array column puts the operator in the
`dataValue`: `{ "dataProperty": "evidenceIds", "dataValue": { "js": "({ $addIf:
this.newEvidenceIds })" } }`. The operator resolves against the row's current
value inside the write (a compare-and-swap that re-resolves when another writer
got in between), so two concurrent appends both land. Do not fetch the array and
write `Array.from(new Set([...old, ...new]))` back: that list is computed from a
read that can be stale, and the later write drops the other caller's append.
`$add` allows duplicates, `$addIf` appends only what is not already there. The
guide is `mscript/array-mutation`.

**A `FetchObjectAction` `properties` list names only the fields the API reads
afterwards.** Not the data object's whole field list, and not the same long
list pasted into a second fetch of the row: `"properties": ["id", "status",
"storeId", "sku", "quantity"]`. The list narrows the row after the read (the
read still loads the whole row), so it shrinks the context and the response, not
the query; each name is a top-level property (a dotted path matches nothing).
Omit it when the API needs the full row.
