---
title: Runtime context card
---

# Runtime context card: what `this` holds

Every MScript expression, every action and every library function that
receives the API's context reads one object, bound as `this`. This card
says, per API type and per workflow step, which names exist on it and what
they hold in the generated service. Each binding named on this card is
checked against the reference compiler's generated code; when the two
disagree, the card is wrong and the check fails.

The full field reference is [Workflow context](../workflow/workflow-context.md);
the step order is [Actions and workflow overview](../workflow/overview.md).
This card is the short form you keep open while writing expressions.

## The steps and what each one adds

A name is readable from the stage after the step that binds it. Read
earlier, it is `undefined`, never an error.

| Step | Stage that can read it | What becomes readable |
|---|---|---|
| 0 | `afterStartBusinessApi` | `this.session`, `this.request`, `this.requestId`, `this.controllerType`, `this.crudType`; on a multi-tenant project `this.callerTenantId`, the effective tenant (session tenant, else the tenant header, else the root tenant), over the slot `this._tenantId` |
| 1 | `afterCheckValidLogin` | `this.isM2M`; a machine call's claimed tenant replaces `this.callerTenantId` here (see [Machine call](#machine-call-service-token)) |
| 2 | `afterReadParameters` | every request parameter as `this.<paramName>`, every Redis parameter as `this.<redisName>`; on a list every auto filter as `this.filter_<prop>`, and `this.pagination` |
| 6 | `afterBuildWhereClause` | `this.whereClause` |
| 7 | `afterFetchInstance` | `this.instance` and `this.<objectName>`: the row the instance fetch read (`update`, `delete`, an ownership-gated `get`) |
| 9 | `afterBuildDataClause` | `this.dataClause` (`create`, `update`) |
| 10 | `afterMain<Crud>Operation` | `this.result`, with the aliases `this.dbResult` and `this.data`, plus the per-type names below |
| 11 | `afterBuildOutput` | `this.output` (the response body being built) |

Steps 3 to 5 and 8 (`afterTransposeParameters`, `afterCheckParameters`,
`afterCheckBasicAuth`, `afterCheckInstance`) bind nothing new, and neither
do `afterSendResponse` and `afterApiEvent`.

## Action results

| Where the action runs | Its result is readable as |
|---|---|
| a stage array (top level) | `this.<contextPropertyName>`, or `this.<actionName>` when `contextPropertyName` is absent |
| a `parallelActions` child | the same: `this.<contextPropertyName>`, else `this.<actionName>` |
| a `loopActions` inner action **with** `contextPropertyName` | `this.<contextPropertyName>` (the last step in which it ran) and, for an object item, `this.<loopItemName>.<contextPropertyName>` (that item's own value) |
| a `loopActions` inner action **without** `contextPropertyName` | nowhere on `this` by its name, unless a stage also schedules it on its own (the validator warns on `this.<actionName>`: `LOOP_INNER_RESULT_NOT_ON_THIS`). Inside the loop it is `stepResults['<actionName>_<stepIndex>']`; after the loop it is `this.<loopName>[i].<actionName>` (the loop's own slot, under its `contextPropertyName` when it has one), because the loop's result is the array of per-step records keyed by inner action name |

So inside a loop the action-name default does not apply: give every inner
action whose result a later action reads a `contextPropertyName`. The loop
item is bound as `this.<loopItemName>`, with the aliases `this.crudItem`
and `this.loopItem`, and the step as `this.stepIndex` and `this.stepResults`.

An action declared with `onActionError: "completeApi"` that failed leaves
its error on `this.<actionName>Error`.

The value an action stores is what its class returns:

| Action | Stored value |
|---|---|
| `UpdateCrudAction` | the ARRAY of updated rows; `[]` when the where clause matched nothing (`onNoRows: "throwError"` turns that into a 404 `ACTION_NO_ROWS_MATCHED`) |
| `DeleteCrudAction` | the array of deleted rows |
| `CreateCrudAction` | the created row (the database layer's `data`, unwrapped) |
| a check action with `checkType: "storedCheck"` (`ValidationAction`, `MembershipCheckAction`, `PermissionCheckAction`, `ObjectPermissionCheckAction`) | the check's own result, which refuses nothing; read it as `this.<contextPropertyName>` or `this.<actionName>`. `checkType` defaults to `storedCheck` on the three permission and membership checks and to `liveCheck` on `ValidationAction` |

## Per API type

### `get`

- Step 10: `this.result` is the row (or `null`), and `this.<objectName>`
  holds the same row.
- A `get` whose where clause addresses no row (no id, no selector, only
  scope terms) reads nothing: `this.result` is `{}` and `this.<objectName>`
  is `null`.
- An ownership-gated `get` fetches at step 7 and returns that row.

### `list`

- Step 2: each auto filter (a property with `isFilterParameter: true`)
  binds as **`this.filter_<prop>`**; an absent or empty value is `null`.
  Read it under that name. The reference compiler (nodejs target) also
  binds `this.<prop>` as a read-only alias of the same value, but only
  when no other name on `this` owns `<prop>` (a request parameter, an
  action result or context value, a loop binding, a tenant slot, a
  member of the generated manager such as `name`). The alias is not the
  contract, and the validator warns on the bare read
  (`MSCRIPT_LIST_AUTO_FILTER_BARE_READ`). A request parameter you declare
  under the same name leaves the auto-filter set: no `this.filter_<prop>`
  is bound and `this.<name>` is its one binding (see
  [Per-property filter parameters](list-api.md#per-property-filter-parameters)).
- Step 2: `this.pagination` is `{ page, pageSize, ... }`.
- Step 10: `this.result` is the database layer's `{ rows, count }` (a
  stored-view list holds the row array instead); `this.<objectNames>` (the
  pluralized object name) is the rows array, and `this.totalCount` the
  total count.

### `create`

- Step 9: `this.dataClause` is the row about to be written.
- Step 10: `this.result` is the created row and `this.<objectName>` the
  same row. On an object with an `onDuplicate` unique index,
  `this.createOutcome` says what happened (`'created'`,
  `'duplicateStopped'`, `'duplicateUpdated'`).

### `update`

- Step 7: `this.instance` and `this.<objectName>` are the row BEFORE the
  update.
- Step 10: `this.result` is the updated row. `this.<objectName>` is not
  rebound by the main operation, so it still holds the pre-update row
  (unless a post-main rewrite re-reads it, see
  [The record after a post-main rewrite](../workflow/workflow-context.md#the-record-after-a-post-main-rewrite)).
- A where clause with no row address is refused with a 500 that says the
  update cannot identify a target: `fullWhereClause: "{}"` is no singleton
  idiom on an update (a fixed clause like that is the validation error
  `UPDATE_DELETE_WHERE_CLAUSE_UNADDRESSED`). Address the row (an id route parameter, a `selectBy`,
  a `fullWhereClause` that names a unique column, or an action at
  `afterBuildWhereClause` or earlier that binds `this.<objectName>Id`
  before the step 7 fetch).

### `delete`

- Step 7: as `update`.
- Step 10: `this.result` is the deleted row, or `null`. The same
  no-address refusal applies.

## Who is calling: `this.session` per trigger

`this.session` is always an object: with no caller it is `{}` plus
`roles: []`, never `null`. A user session carries the user row's columns
(`userId`, `roleId`, the tenant under the project's own name
`<tenantName>Id`) and, on a multi-tenant project, `tenantCodename`; there
is no generic `session.tenantId` on a session the project mints itself.
The tenant column below is for a multi-tenant project; on a single-tenant
project `this.callerTenantId` is `null`.

| Trigger | `this.controllerType` | `this.session` | Parameters read from | Tenant (`this.callerTenantId`) |
|---|---|---|---|---|
| REST with a user token | `'rest'` | the user's session | query string and body, under each parameter's `dataPath` | the session's `<tenantName>Id` |
| Kafka-triggered API | `'kafka'` | the event envelope's `actor` (`userId`, `sessionId`, `tenantId`, `roleId`), its `tenantId` copied under `<tenantName>Id` | the event's record (`this.request.body`); a parameter with `httpLocation: "request"` reads the raw envelope instead, which is `this.request.event` (`old`, `type`, `actor`, ...) | the actor's tenant; a system actor runs as the root tenant, a user actor without one is refused `KAFKA_EVENT_TENANT_REQUIRED` |
| Cron run | `'cron'` | `{}` (no user) | the run input; a scheduled tick passes `{}` | the root tenant |
| Internal call `API.<name>(params, context?)` | `'internal'` | `context.session`, else `{}` | the `params` object | the passed session's tenant, else the root tenant |
| Machine call (service token) | `'rest'` | no user session unless the caller forwarded a user token | query string and body | see below |

`API.<name>(params, context?)` resolves to the API's response body and
throws on an error status; an `API.*` call made inside another internal
call throws `INTERNAL_CALL_DEPTH_EXCEEDED`.

### Machine call (service token)

A verified service token sets `this.isM2M` at step 1. When the token
signs a `callerTenantId` claim and no user session rides along, that claim
becomes the request's tenant at step 1: `this.callerTenantId` (and the
slots `this._tenantId` and `this._<tenantName>Id` under it) hold it. It is
NOT written into `this.session`, so `this.session.<tenantName>Id` is empty
on a machine call. A forwarded user session keeps the user's tenant, and a
claim that disagrees with it is refused `M2M_TENANT_MISMATCH`.

### The effective tenant: `this.callerTenantId`

Read the tenant of any call as **`this.callerTenantId`**. It is the tenant
the generated service scopes the call to, the same value its where-clause
pin, create stamp and search-index pin use, whichever source the call
carries:

| The call carries | `this.callerTenantId` |
|---|---|
| a user session | the session's tenant |
| a verified service token with a `callerTenantId` claim, no user session | the claim (from step 1) |
| no session tenant and no claim, a tenant header | the tenant the header resolved to |
| a Kafka event | the event actor's tenant |
| none of these | the root tenant |

It is `null` on a single-tenant project. It is read-only: an assignment
throws. Library code reads it from the manager it was handed:
`LIB.fn(this)` and `api.callerTenantId` inside the function.

On a call with no session tenant and no claim, the value is the tenant the
request itself named (the tenant header). It scopes what the call reads and
writes, but it does not prove that the caller belongs to that tenant: an
anonymous caller can name any tenant. Do not grant access on this value
alone; gate on the session or a role.

Do not read the tenant from `this.session.<tenantName>Id` (empty on a
machine call) or from `this.<tenantName>Id`: that is a convenience alias
that a same-named request parameter of the API replaces.

## Library code

### Database layer

Library code imports the database layer as `dbLayer`. The helper names are
`<operation><ModelName>`, where `ModelName` is the object name with its
first letter upper-cased: `order` gives `createOrder`, `getOrderById`,
`updateOrderById`. A system table keeps its prefix, so `sys_orderPayment`
gives `getSys_orderPaymentById`; the `getSys_*` helpers are the same
family, not a separate API.

| Helper | Returns |
|---|---|
| `create<Model>(data, context?)` | `{ success, data?, error?, existing? }` |
| `update<Model>ById(id, data, context?)` | `{ success, affectedRows, data? }`; `success: false` when no live row matched (it does not throw) |
| `update<Model>ByMQuery(data, query, context?)` | the array of updated rows |
| `delete<Model>ById(id, context?)` | the deleted row, or `null` |
| `get<Model>ListByMQuery(query)` | an array of rows |
| `list<Model>(options)` | `{ rows, count }` |

`context` is `{ session, requestId }`; pass the caller's so the events
carry the actor.

### Reading another service's projection

The cross-service readers take the context LAST, after every optional
positional argument:

| Reader | Signature |
|---|---|
| object | `fetchRemoteObjectByMQuery(objectName, query, ctx?)` |
| object, raw query | `fetchRemoteObjectByElasticQuery(objectName, elasticQuery, ctx?)` |
| list | `fetchRemoteListByMQuery(objectName, query, from?, size?, sort?, ctx?)` |
| list, raw query | `fetchRemoteListByElasticQuery(objectName, elasticQuery, from?, size?, sort?, ctx?)` |
| stats | `fetchRemoteStatsByMQuery(objectName, query, stats?, bucketBy?, ctx?)` |

`from` defaults to `0`, `size` to `100`, `sort` to `null` and `stats` to
`['count']`. A list call written `fetchRemoteListByMQuery(name, query, ctx)`
passes the context as `from`. `ctx` is
`{ session?, requestId?, includeArchived?, textFields? }`. The
`fetchRemoteObjectByMQueryWithStatus` and
`fetchRemoteListByMQueryWithStatus` variants take the same arguments and
answer `{ data, failure }`. None of them scopes by tenant: put the tenant
column in the query yourself.

## The parameter name and the wire key

A request parameter has two names. `name` is its binding: the value is read
into `this.<name>`. `dataPath` is the key the caller sends (it defaults to
`name`). The service API descriptor (`_api.json`) lists body and query
parameters under `name`, so when a parameter declares a `dataPath` that
differs from its `name`, a client must send the `dataPath` key; the
descriptor's key is then the binding, not the wire key.

## See also

- [Workflow context](../workflow/workflow-context.md),
  [Parallel and loops](../workflow/parallel-and-loops.md)
- [List API](list-api.md), [API manager](api-manager.md)
- [MScript step context](../mscript/step-context.md),
  [MScript syntax](../mscript/syntax.md)
