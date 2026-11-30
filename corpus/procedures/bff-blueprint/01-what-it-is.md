# BFF module authoring, page 1: what the BFF is, structure

One section page of the BFF module procedure. The card [`../bff-blueprint.md`](../bff-blueprint.md) holds the steps and one line
per rule (ids `BB1.<k>` for this page); this page holds the full text. Read it when a step or a
rule of the card sends you here, once per run. "Section N" in the text names a section of the
former single file; the card's section table says which page holds it.

## 1. What the BFF is (and isn't)

The BFF is a **configuration-only service**: no data objects, no business
APIs. Its entire job is to declare DataViews — denormalized, read-optimized
Elasticsearch views that join data from multiple services into shapes a
consumer can use in a single fetch. Consumers are NOT the frontend (direct
frontend access to BFF was removed); they are:

- **Business services** — a list/get BusinessApi can opt into a DataView
  instead of a dynamic select-join. Materialize when the endpoint is hot or
  the joined shape is deep (rough threshold: 3+ joins); otherwise a dynamic
  select-join is the same cost as a local join.
- **Notifications** — the notification service needs joined payload data at
  event time and cannot join at runtime itself.
- **Custom code** — `LIB.dataViews.<viewName>(filter?, { page, limit }?)`
  from a library function, hook or action returns the view's rows (#4846).
  Code serving a caller passes `{ session: this.session }` (or
  `{ scoped: true }` inside an api request): the read is pinned to the
  caller's tenant and active-only, like the consuming api's where clause.
  Without either option it is a SYSTEM read (every tenant's rows), for
  system work only.

**Stored or dynamic — both are consumable (#4846).** A DataView is a
reusable query definition first; `viewBasics.isStored: true` adds the
Elasticsearch materialisation on top.

- **Stored** (`isStored: true`): an index is built and kept in sync from
  the source events; a binding api reads the joined document from it. Fast,
  seconds-stale. Choose it for hot lists and for data SQL serves poorly.
- **Dynamic** (the default): nothing is indexed. An api that binds it with
  `apiOptions.dataViewName` reads its object from the DATABASE with its own
  where clause exactly as authored (selectBy / fullWhereClause /
  additionalClauses — an `$or` visibility rule included) and the view's
  aggregates/stats are joined onto each row per request. Choose it for a
  LIVENESS read (remaining capacity, a single-row read-your-own-write page)
  where a seconds-stale index would lie. A notification bound to a dynamic
  view computes its document when the event arrives.
- A dynamic view pays its joins on every read: keep read-time LIST apis
  paged. Every list is paged unless it declares
  `paginationOptions.unpaged: true`; that opt-out on a read-time list is
  refused (`UNPAGED_DATAVIEW_UNSUPPORTED`) and `DATAVIEW_READ_TIME_UNBOUNDED`
  explains its cost. The retired `paginationEnabled` is ignored. Validation
  reports each read-time binding as `DATAVIEW_READ_TIME` (info) —
  `DATAVIEW_NOT_STORED` is retired.

**No gap-fill views.** Author only what `bff-spec` lists (service-requested
views plus notification payload views). A use case the spec did not request
is served by a dynamic select-join inside its service, not by a speculative
materialized view here. Spec-is-a-source still applies the other way: when
a listed view is wrong (broken key, impossible join), design what is right
and record the deviation.

### Structural map — how it differs from the generic service shape

The module lives at the project-root path `bffService` (NOT under
`services/`). Top-level pattern `BFFService` — two chapters only:

| Blueprint path | Pattern | What it holds |
|---|---|---|
| `bffService/serviceSettings/documentation` | `ModuleDocumentation` | `frontendDocument` — UX-intent prose (section 4) |
| `bffService/dataViews/<ViewName>` | `DataView` | one named item per view |
| `bffService/dataViews/<ViewName>` → `viewBasics` | `ViewBasics` | `name`, `isStored`, `mainObject` (`serviceName:objectName`), `properties` (subset to carry, or omit for all) |
| `... /<ViewName>/aggregates/<Name>` | `ViewAggregate` | one named item per joined record set |
| `... /<ViewName>/stats/<Name>` | `ViewStat` | one named item per bucketed aggregation |

The generated service builds under the system service name **`bff`**.

### The deprecated `lookups[]` chapter — REJECTED

Older docs and specs may reference `ViewLookup` /
`bffService/dataViews/<View>/lookups/<Name>`. That chapter is deprecated in
the DataView pattern and **a write to `.../lookups/...` is rejected by the
server**. Single-related-record joins (the old "lookup" use case — e.g.
enriching an order with its customer record) are expressed as a
`ViewAggregate` with **`oneToMany: false`**. When the spec uses the word
"lookup" or asks for a `lookups` section, convert each entry to a
single-record aggregate.
