---
title: UPDATE_DELETE_WHERE_CLAUSE_UNADDRESSED
code: UPDATE_DELETE_WHERE_CLAUSE_UNADDRESSED
severity: error
summary: an id-less update or delete whose fullWhereClause names no row
---

# `UPDATE_DELETE_WHERE_CLAUSE_UNADDRESSED`

Severity: **error**. An id-less update or delete whose fullWhereClause names no row.

## What it means

An `update` or `delete` API with no id in its route resolves its target row from the where clause. The
generated manager discounts the soft-delete pin (`isActive`) and the tenant pin, and when nothing is
left that restricts a row it refuses the call with a 500 ("cannot identify a target ...: its
where-clause carries no selector") instead of changing an arbitrary row. This API's `fullWhereClause`
is a fixed literal with no such term (`"{}"`, `({ isActive: true })`), so **every** call is refused.
`fullWhereClause: "{}"` is no singleton idiom on a write API. See
[Update APIs](../../business-apis/update-api.md) and the
[Runtime context card](../../business-apis/runtime-context.md#update).

## How to fix

- Add the id segment to the route (`/<path>/:<objectName>Id`), or a `whereClause.selectBy`.
- Or write a `fullWhereClause` that names a column; for a singleton, a unique constant column such as
  `{ key: 'site' }`.
- Or bind the row id before the fetch: an action at `afterBuildWhereClause` or earlier whose
  `contextPropertyName` is `<objectName>Id`.

## When it may stay

Never: the request fails on every call. A clause that reads a request value, a declared
`<objectName>Id` parameter or an action that writes `<objectName>Id` does not draw the finding.

See also the [index of validator codes](./index.md) and [Rules the validator enforces](../validator-rules.md).
