---
title: SLUG_GET_API_SOURCE_UNSUPPORTED
code: SLUG_GET_API_SOURCE_UNSUPPORTED
severity: error
summary: the get api a by-slug api would be copied from does not select by id
---

# `SLUG_GET_API_SOURCE_UNSUPPORTED`

Severity: **error**. The get api a by-slug api would be copied from does not select by id.

## What it means

The object's one get api is the source the `get<Object>By<Property>` api is copied from. The copy
keeps every authored part and replaces only the selector: the id route segment, the `<object>Id`
request parameter and the id-selector `fullWhereClause` (`{ id: this.bookId }`) become a select by
the slug. That works only when the source selects by id. The finding names the reason: the source
selects by another property, its `fullWhereClause` is more than the id selector, or it reads
`this.<object>Id` somewhere else (an additional clause, an action), which the copy would not have.

See [Slugs for data objects](../../cookbook/slugs-for-data-objects.md).

## How to fix

- Make the get api select by id only, and move the extra conditions into `additionalClauses` that do
  not read the id parameter.
- Or write `get<Object>By<Property>` yourself: an authored api with that name replaces the copy.

## When it may stay

Never: the copy would read the wrong record or a missing parameter.

See also the [index of validator codes](./index.md) and [Rules the validator enforces](../validator-rules.md).
