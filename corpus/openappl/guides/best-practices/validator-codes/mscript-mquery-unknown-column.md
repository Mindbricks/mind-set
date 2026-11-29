---
title: MSCRIPT_MQUERY_UNKNOWN_COLUMN
code: MSCRIPT_MQUERY_UNKNOWN_COLUMN
severity: error
summary: a where clause filters on a column the data object does not have
---

# `MSCRIPT_MQUERY_UNKNOWN_COLUMN`

Severity: **error**. A where clause filters on a column the data object does not have.

## What it means

An MQuery filter in a where clause names a key that is not a property of the data object (and not a
system or tenant column). The keys are written verbatim into the generated query, so every request that
reaches it fails with a database error. A key that names a column of a **related** object
(`customer.name`) is the same error: the generated queries do no join, so a related column cannot be
used in a where clause. Soft-delete columns (`isActive`, `_archivedAt`) exist only when the object has
`useSoftDelete: true`.

## How to fix

- Fix the property name to one the message lists.
- To filter by a related object, filter on the foreign-key column of this object, or fetch the related
  object first (a fetch action) and filter by its result.
- Use a [join](../../composition/select-join.md) only where a join feature exists for that path.

## When it may stay

Never: the error is a certain database failure at request time.

See also the [index of validator codes](./index.md) and [Rules the validator enforces](../validator-rules.md).
