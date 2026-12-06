---
title: GEO_VISIBILITY_FILTER_ID_NOT_OBJECTID
code: GEO_VISIBILITY_FILTER_ID_NOT_OBJECTID
severity: error
summary: a geo visibilityFilter of a MongoDB object pins id to a literal that is not an ObjectId
---

# `GEO_VISIBILITY_FILTER_ID_NOT_OBJECTID`

Severity: **error**. A geo visibilityFilter of a MongoDB object pins `id` to a literal that is not an ObjectId.

<!-- Emitted from: `src/patterns/custom/ObjectGeoSettings.ts`. Sample message: visibilityFilter.id on the MongoDB object "place" must be a 24-character hex ObjectId string or null -->

## What it means

`objectSettings.geoSettings.visibilityFilter` is a static where object merged into every geo route of
the object. On MongoDB storage the row id is stored as `_id`, and the geo routes match an `id` key
against `_id`. The database casts the literal to an ObjectId first, and a value that is not 24 hex
characters (a short string, a number, a boolean) cannot be cast: every geo query of the object would
answer a server error instead of rows.

## How to fix

- Use the row's ObjectId: a 24-character hex string such as `"64b7f0c2e4b0a1b2c3d4e5f6"`.
- Or use `null`, or remove the `id` key; to narrow the map to a set of rows, filter on a column of
  the object instead (`isPublished`, `moderationStatus`).

## When it may stay

It may not: the filter can never match and breaks the geo surface of the object. The same filter on
a relational object is not checked.

See also the [index of validator codes](./index.md) and [Rules the validator enforces](../validator-rules.md).
