# Review, page 1: ownership, tenant scope

One section page of the review checklist. The card [`../review.md`](../review.md) holds the steps and one line
per rule (ids `RV1.<k>` for this page); this page holds the full text. Read it when a step or a
rule of the card sends you here, once per run. "Section N" in the text names a section of the
former single file (`review.md`); the card's section table says which page holds it.

## 1. Ownership fields and `ownershipCheck`

**Check.**

- Every data object whose rows belong to one user has exactly one property marked
  `sessionSettings.isOwnerField: true` with `sessionSettings.sessionParam: "userId"` (or
  the session field that identifies the user).
- Every get, update, delete and list API that must only reach the caller's own rows sets
  `authOptions.ownershipCheck: true`. The object's `dataObjectAccess` is a default for its
  APIs, not a replacement for this flag.
- `ownershipCheck` appears only on objects that have an owner field, and not on create
  APIs.
- A create API does not write the owner property from a data clause item or a request
  value.

**Why.** The owner of a row is the user who created it, taken from the session. With no
owner field nothing identifies the owner, so no gate can be generated. On a create there
is no row yet, so the flag does nothing. An owner written from the request lets a caller
create rows in someone else's name; an owner written from a data clause on a create is
discarded, because the session wins, and on an event-triggered create the session is the
triggering actor, so the row lands with the wrong owner.

**Fix.** Mark the owning property (`isOwnerField`, `sessionParam`). Set `ownershipCheck`
on each private get, update, delete and list API. For a create under a parent the caller
must own, use `authOptions.parentOwnershipChecks` instead of `ownershipCheck`. Remove
owner entries from create data clauses.

| Code | Severity | Rule |
|---|---|---|
| `OWNERSHIP_CHECK_WITHOUT_OWNER_FIELD` | error | `ownershipCheck` on an object with no owner field |
| `OWNERSHIP_CHECK_NOT_APPLICABLE` | warning | `ownershipCheck` on a create API |
| `OWNER_CLAUSE_SHADOWED_BY_SESSION` | error | a create data clause item writes the owner field |
| `OWNER_PROVENANCE_PAYLOAD_WITH_REST_CREATE` | error | the owner comes from the payload on a create callers can reach |
| `PARENT_OWNERSHIP_OWNER_FIELD_NOT_FOUND`, `PARENT_OWNERSHIP_OBJECT_NOT_FOUND` | error | a parent ownership check names an owner field or object that does not exist |

## 2. Tenant scope

**Check.** In a multi-tenant project
(`authentication.loginDefinition.tenantSettings.useMultiTenantFeature: true`):

- every object that holds one tenant's data sets
  `authorization.objectDataIsInTenantLevel: true` explicitly;
- every object that is shared by all tenants (a global catalogue, reference data) sets it
  to `false` explicitly;
- every API with `authOptions.apiInSaasLevel: true` really is a cross-tenant surface and
  says so with `authOptions.crossTenantScopeOf`.

**Why.** Only a stored `true` adds the tenant column and the tenant filter. The schema
lists `true` as the default, but an object that omits the flag gets no column and no
filter, so its rows are visible to every tenant. `apiInSaasLevel` removes the tenant
filter from an API's reads: rows of every tenant come back.

**Fix.** Write the flag on every data object. Remove `apiInSaasLevel` from APIs that are
not meant to cross tenants; on the ones that are, add `crossTenantScopeOf` naming the
source.

| Code | Severity | Rule |
|---|---|---|
| (none) | manual | a tenant-owned object without an explicit `objectDataIsInTenantLevel: true` |
| `SAAS_LEVEL_TENANT_READ_UNDECLARED` | warning | `apiInSaasLevel` reads a tenant-scoped object without `crossTenantScopeOf` |
| `CROSS_TENANT_READ_WITHOUT_SAAS_LEVEL` | warning | `crossTenantScopeOf` without `apiInSaasLevel`, so nothing is waived |
