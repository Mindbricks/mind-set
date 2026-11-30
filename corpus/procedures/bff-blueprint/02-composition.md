# BFF module authoring, page 2: composition rules

One section page of the BFF module procedure. The card [`../bff-blueprint.md`](../bff-blueprint.md) holds the steps and one line
per rule (ids `BB2.<k>` for this page); this page holds the full text. Read it when a step or a
rule of the card sends you here, once per run. "Section N" in the text names a section of the
former single file; the card's section table says which page holds it.

## 2. Composition rules

**Aggregates** — ONE pattern covers both cardinalities:

- `oneToMany: true` → child records joined in; the result is an ARRAY under
  the named property (an order's line items).
- `oneToMany: false` → a SINGLE related record (one-to-one / many-to-one —
  an order's customer).

Fields: `name` (output property), `childObject`
(`serviceName:objectName`), `parentKey` (key on the view's main object),
`childKey` (matching key on the joined object), `oneToMany`, optional
`properties[]` (subset to project), optional `condition` (MScript on the
parent record), optional `checkIn` (MScript on each child record). There is
no `mainObject` field on an aggregate (it inherits from
`viewBasics.mainObject`).

**Stats** — bucket-based aggregations (conceptually Elasticsearch bucket
aggs). Fields: `name`, `childObject` (object to aggregate — may be a
previously defined view), `parentKey` (the bucket owner on the main
object), `childKey` (the FK relating child to parent), optional `select`
(MScript pre-filter on child records), and `aggList[]` of `AggregateItem`s
— each `{ name, aggField, aggType, dataType, filterValue? }` (empty list =
default count). One stat groups once and can compute several filtered
metrics via multiple aggList items.

> The Ada corpus described an older flat stat shape
> (`sourceObject`/`aggregationType`/`aggregationField`/`filterClause`);
> the current pattern is the bucketed shape above. When in doubt,
> read `openappl/spec/ViewStat.md` and its `openappl.json` entry; the ontology wins.

**MScript slots** (`condition`, `checkIn`, `select`, `filterValue`) bind
the record to `this` — read fields as `this.<field>` (descriptor form,
e.g. `{ "js": "this.status === 'active'" }`). There is **no `parent`
binding** in any DataView script slot — parent/child correlation is the
parentKey/childKey join; a bare field name or `parent.<field>` read does
not resolve and is refused at validation.

**Join-key accuracy is critical.** A wrong key fails silently at query
time. Verify every `parentKey`/`childKey` against the live objects with
a read of `services/<svc>/dataObjects/<obj>` in `blueprint.json`, always the
object sub-path, never the whole service (a real service subtree is
huge; the object path answers the question). Do not guess, and do not
trust the spec's field names without this check.
