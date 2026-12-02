# Blueprint authoring, section 5: Explicit-mode API shape

One section page of the blueprint authoring procedure. The card
[`../blueprint-authoring.md`](../blueprint-authoring.md) holds the lane steps and one line
per rule (ids `BA5.<k>` for this page); this page holds the full text. Read it when a
step or a rule of the card sends you here, once per run. "Section N" and "§N" in the text
name the other section pages of this folder (`0N-*.md`).

## 5. Explicit-mode API shape

Every create/update API declares two arrays:

- **`requestParameters[]`** — every caller-supplied input (body, path, query,
  header). Properties auto-injected via `sessionSettings`/`staticJoin` are
  OMITTED. `:paramname` segments in `routePath` auto-bind to `this.paramname`
  (`httpLocation: 'urlpath'`) — redeclare only to override type/transform/
  description. `dataExample` is REQUIRED on every Object-typed parameter
  (consumers, test fillers and forms guess otherwise) and date examples must
  anchor to the current date, not a hardcoded year.
- **`dataClauseItems[]`** — every column the API writes, as `{ name, value }`
  with an MScript `value`: `this.x` lifts the request field, a literal like
  `'draft'` forces a system value (and then do NOT expose a matching request
  parameter), `this.x || 'draft'` defaults on omit. Session/static-join
  properties NEVER appear here — the property-level activation writes them.
  On `create`, every NOT-NULL column must be covered here or by an
  activation block — there is no third path that builds. On `update`,
  partial writes are the correct shape: list ONLY the columns this API
  changes (unlisted columns keep their values, and a value that resolves to
  `undefined` at runtime is skipped at the DB layer, so `this.title` on an
  optional input correctly no-ops when omitted). Do NOT pad the array with
  re-passes of columns the API does not change.

Read APIs never carry `dataClauseItems[]`; they may carry
`requestParameters[]` for filters and extra inputs. On `list` APIs every
`isFilterParameter: true` property is wired automatically as an auto filter
that binds `this.filter_<prop>` (read it so: a bare `this.<prop>` is at most a
fallback alias where nothing else owns the name, and draws MSCRIPT_LIST_AUTO_FILTER_BARE_READ) and is ANDed with a
hard-coded base `whereClause`. Leave it undeclared when the caller's value
should simply narrow the rows. DECLARE it in `requestParameters[]` when the
API must decide how the value applies: it then leaves the auto-filter set,
binds only `this.<name>`, and filters nothing until your `whereClause` /
`additionalClauses` (or `selectBy`) reads it - the way to make it optional
beside an own-scope clause, or to keep a payload key that shares a
property's name from silently filtering the list (`list-api.md`,
"Per-property filter parameters"; `LIST_PARAM_NOT_A_FILTER` warns when only
an action reads it).
What `this` holds per API type and step: `guides/business-apis/runtime-context.md`.

**`listOptions` carries a REQUIRED `queryCache` field whenever present** —
omit the whole section or fill the field (verified live). A `SortByItem` is
`{ name, property, order }` (the `name` label is mandatory).

**Routes are explicit.** Always set `restSettings.routePath` — FLAT on
restSettings (the `configuration` wrapper is legacy and auto-lifted with a
notice, #134; the field is `routePath`, not `path`/`url`); the HTTP method derives from
`crudType` (create POST, list/get GET, update PATCH, delete DELETE;
`forcePOSTMethod: true` to force POST). Conventions: `POST /orders`,
`GET /orders`, `GET|PATCH|DELETE /orders/:orderId`, verb style
`POST /orders/:orderId/cancel`, singleton `GET /commissionconfigs/active`,
webhook `POST /webhooks/stripe` (with `loginRequired: false`). A leading
`/v1` is auto-extracted into `apiVersion` — never double-prefix.

**Single-record selector resolution** (get/update/delete), in priority order:
`whereClause.fullWhereClause` -> `whereClause.selectBy` -> non-id `:param` in
the route (auto-selectBy) -> the `:objectId`/`:id` segment -> ELSE an empty
clause, which addresses no row. For any non-trivial selection write
`fullWhereClause` explicitly. A clause that addresses no row (`"{}"`, or only
the tenant / soft-delete scope) is NOT a singleton idiom: an `update` or
`delete` refuses it with a 500 ("cannot identify a target"), and a `get`
answers no record. On an id-less `update` or `delete` a fixed literal clause
of that kind is already the validation error
`UPDATE_DELETE_WHERE_CLAUSE_UNADDRESSED`. For a singleton, address the row: a `fullWhereClause` on a
unique constant column (`{ "js": "({ noticeKey: 'site' })" }`), a `selectBy`,
the id route segment, or an action at `afterBuildWhereClause` or earlier that
binds `this.<objectName>Id` before the instance fetch.

**A where-clause key must be a column of the filtered object.** The
semantic validation refuses a static key that is not one, or that names a
related object's column (`customer.name`), as the error
`MSCRIPT_MQUERY_UNKNOWN_COLUMN`. A key computed at run time is not checked,
and a miss such as `{ userId: this.session.userId }` on an object whose
column is `ownerId` then dies at runtime with a SQL `column does not exist`
500.
The structural check (`mindset validate`) checks no key at all.
Before writing any where clause, confirm
the property names against the object in `blueprint.json` and the resolved
property set below, especially on PATTERN-GENERATED objects, whose column
vocabulary you did not author: the shopping-cart pattern's Cart object
keys its owner as **`ownerId`** (null for guest carts), not `userId`
(pilot: every cart API 500'd until the filter was corrected).

**The campaign store of a multi-tenant cart is service-wide and
platform-operator-only; every write surface on it must be restricted to the
platform operator.** The `{cart}Campaign` object (dynamic promotions) has no
tenant column and the promotion engine applies every enabled row to EVERY
tenant's cart, so a tenant role that writes it sets promotions for all
tenants. The generated `/campaigns` routes already refuse tenant roles; a
write surface YOU author must too: a create / update / delete BusinessApi on
the object, a crud action whose `childObject` is the object, or an agent
`crudScopes` entry naming it (a hub agent assigned to the cart service
included). An `API.<x>` internal call runs as the system with no role gate,
so an api that writes the store must not set `hasInternalCallController`, and
only a platform-operator api may call `API.<x>` on one. Give each one `checkRoles` of `superAdmin` /
`saasAdmin` only (and `absoluteRoles`, if any, from the same roles; a multi-tenant project has no role
named `admin`, #5701),
keep `loginRequired: true` and set `M2MAllowed: false`; otherwise validation
refuses it with `CART_CAMPAIGN_WRITE_NOT_PLATFORM_OPERATOR`. READS are held
to the same rule, because the rows carry every tenant's coupon codes: a get /
list BusinessApi on the object, a fetch / stats / search / elastic / parent
action reading it in any api (a `svc:obj` reference from another service
included), a crudScopes `get_` / `list_` tool bound to such an api, a
`graphQueryAction` whose Cypher (inline, or the `graphLayer.queries[]` entry it
names) reads the store's graph projection (only when you author the store
object with a `graphProjection`), a get / list api whose `dataViewName` names a
DataView sourcing the store (as `mainObject`, an aggregate or a stat
`childObject`, directly or through an upstream view), and the
same internal-call door, are refused with
`CART_CAMPAIGN_READ_NOT_PLATFORM_OPERATOR` unless platform-operator-only. So is
an event notification whose `eventDataSettings.dataViewName` names such a view,
unless every target is a `role` target of `superAdmin` / `saasAdmin` (the view
document rides the notification metadata to every recipient). If
you author the store object yourself, do not give it a `graphProjection`
(`CART_CAMPAIGN_STORE_GRAPH_PROJECTED`: any Cypher on the provider would read
the codes) or `objectDataIsInTenantLevel: true`
(`CART_CAMPAIGN_STORE_TENANT_LEVEL`: the promotion loader ignores it). In a
SINGLE-tenant project an agent `crudScopes` entry on the store must be gated
to the campaign operator (#5834): every `create_` / `update_` / `delete_`
tool bound to an api whose `checkRoles` are operator roles only (`superAdmin`
/ `admin` / `saasAdmin` / `tenantOwner` / `tenantAdmin`, `loginRequired: true`,
`M2MAllowed: false`), and a `get_` / `list_` tool bound to an api only if that
api is restricted the same way; otherwise
`CART_CAMPAIGN_AGENT_TOOL_NOT_CAMPAIGN_OPERATOR`. Every other surface above
is held to the same campaign-operator gate in a SINGLE-tenant project too
(#5885): an authored write api, crud action or internal-call door on the store
is refused with `CART_CAMPAIGN_WRITE_NOT_CAMPAIGN_OPERATOR`, a read surface
(get / list api, read or graph action, DataView-serving api, internal call, an
event notification whose audience is not operator role targets only) with
`CART_CAMPAIGN_READ_NOT_CAMPAIGN_OPERATOR`, and a `graphProjection` on an
authored store with `CART_CAMPAIGN_STORE_GRAPH_PROJECTED`. The
write, read, graph-projection and single-tenant agent-tool and surface codes are
refused at build SUBMISSION even under `skipValidation: true` (which only lifts
the submission gate for ordinary findings; the build worker still fails the
job on any validation ERROR).
Custom code that
calls the campaign dbLayer functions directly (a library function, an edge
controller, an agent `customTools` / `libraryTools` handler) is outside every
framework gate and must check the platform operator itself before the write
(for example `isPlatformOperator(req)` from `common`); so is custom code calling
`LIB.dataViews.<view>` on a view that sources the store, which validation warns
on (`CART_CAMPAIGN_LIB_DATAVIEW_READ`).

**The resolved property set.** An object's columns in the BUILT model are
what you authored, plus what
the system service injects, plus the framework system columns
(`id`, `isActive`, `createdAt`, `updatedAt`, the tenant FK). That holds for
the platform objects too, not just your own: `auth` (`user`, `userSession`,
`givenPermission`, the tenant object, the avatar buckets), `notification`,
`bff` and `agentHub`. So `auth:user` lists `fullname` (or `name`+`surname`,
per `userNameType`), `avatar`, and `mobile` when a mobile identifier is
configured; join against them with confidence. The system-service chapters
(`openappl/compiler/09-system-services.md` and its sub-chapters) and the
derived surface (`openappl/compiler/12-derived-surface.md`) say what is
injected.

**`fullWhereClause` REPLACES, `additionalClauses` COMPOSE.** A
`fullWhereClause` on a get/update/delete API overrides ALL default selector
logic — the framework does NOT auto-add a filter for the route's `:id`
segment on top of yours; the auto-id binding fires only when the whereClause
section is empty. The classic bug:

```js
// ❌ WRONG on GET /conversations/:conversationId — the URL param is IGNORED.
// The query becomes "any conversation owned by this user" and (with the
// latest-record ordering) silently returns the most recent one. Build
// passes, health passes; only a test comparing the returned id catches it.
fullWhereClause: { "js": "{ $or: [{ buyerId: this.session.userId }, { sellerId: this.session.userId }] }" }

// ✅ RIGHT — include the id yourself...
fullWhereClause: { "js": "{ id: this.conversationId, $or: [ ... ] }" }
// ✅ ...or keep the id selection default and layer the access rule as an
// additionalClause — additionalClauses are ALWAYS AND-appended onto
// whatever selectBy / fullWhereClause / the id-binding produced.
```

`ownershipCheck: true` covers the single-owner-field case (id binding AND
owner check are added automatically) but not `$or`-style multi-owner rules —
those need one of the two shapes above.
