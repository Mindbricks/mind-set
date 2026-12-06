# Review, page 3: public APIs and where clauses

One section page of the review checklist. The card [`../review.md`](../review.md) holds the steps and one line
per rule (ids `RV3.<k>` for this page); this page holds the full text. Read it when a step or a
rule of the card sends you here, once per run. "Section N" in the text names a section of the
former single file (`review.md`); the card's section table says which page holds it.

## 5. Public APIs and their where clauses

**Check.** For every API with `authOptions.loginRequired: false`:

- it carries no `checkRoles`, `ownershipCheck`, `permissionCheck` or parent ownership
  check (they are all switched off by `loginRequired: false`);
- a public get or list has a where clause that returns only rows meant for the public
  (for example `{ "js": "{ status: 'published' }" }`), not every row of the object;
- a public create, update or delete is intended, and its abuse limits are designed;
- a public object with a geo property, or a view read by a public API, limits what it
  exposes.

For every update and delete API (public or not): the route or the where clause names the
row it acts on.

**Why.** `loginRequired: false` short-circuits every role, permission and ownership
check: the gates written beside it guard nobody. A public list without a where clause
publishes drafts, deleted-by-status rows and other users' data. An update with no row
selector, or a where clause with no request value in it, changes every matching row on
every call.

**Fix.** Remove the gates, or set `loginRequired: true`. Add the where clause that limits
public reads to public rows. Restrict the response with a select clause. Give updates and
deletes a `:id` path parameter or a `selectBy`.

| Code | Severity | Rule |
|---|---|---|
| `PUBLIC_API_WITH_ROLE_GATE` | error | a gate on an API that `loginRequired: false` switches off |
| `PUBLIC_MUTATION_AUTHZ_PIPELINE_OFF` | warning | an anonymous write to a non-public object that authors `ownershipCheck: false` or an empty permission check, which guard nobody (empty role lists do not count) |
| `ABSOLUTE_ROLES_ONLY_ON_PUBLIC_WRITE` | error | a write whose only gate is `absoluteRoles`, which is a bypass list, so every logged-in caller passes |
| `MACHINE_ROUTE_OPEN_TO_USERS` | error | an API that declares machine intent (an `m2m` / `machine` route segment, a name ending in `ForMachine`) but that users reach: `requiredCallerKind` is `any` and no gate runs ([Machine-only APIs](../../openappl/guides/business-apis/overview.md#machine-only-apis)) |
| `GEO_PUBLIC_SURFACE_UNFILTERED` | warning | a public object with a geo property and no visibility filter on its geo routes |
| `DATAVIEW_PUBLIC_UNPROJECTED` | warning | a view without a property list read by a public API |
| `EXPOSE_SECRETS_ON_ANONYMOUS_API` | warning | a secret column exposed by an API anonymous callers reach |
| `UPDATE_DELETE_WITHOUT_ROW_SELECTOR` | error | an update or delete that does not identify its row |
| `WHERECLAUSE_UNSCOPED_CASCADE` | warning | an update or delete action whose where clause uses no request value |
| (none) | manual | a public get or list with no where clause on an object that has non-public rows |
