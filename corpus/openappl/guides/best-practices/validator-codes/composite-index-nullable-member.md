---
title: COMPOSITE_INDEX_NULLABLE_MEMBER
code: COMPOSITE_INDEX_NULLABLE_MEMBER
severity: warning
summary: a composite index with an upsert or reject policy includes a member that may be NULL
---

# `COMPOSITE_INDEX_NULLABLE_MEMBER`

Severity: **warning**. A composite index with an upsert or reject policy includes a member that may be NULL.

## What it means

A composite index whose `onDuplicate` is not `doInsert` includes at least one property that is not
required. A key that carries a NULL is never a duplicate: the generated duplicate check skips a record
with a null index field, and the database unique index treats NULLs as distinct. For such a row
`doUpdate` never updates, `throwError` never rejects and `stopOperation` never skips: every write
inserts a new row. An upsert meant to keep one row per grain then grows one row per write.

The finding names the index and each nullable member. See [Indexes](../../data-modeling/indexes.md).

## How to fix

- Make every member required (`isRequired: true`), with a `defaultValue` sentinel (an empty string or
  a fixed uuid) where the value can genuinely be absent, so the key is never NULL.
- Or set `nullsNotDistinct: true` on the index (PostgreSQL 15 or later, declared with
  `serviceOptions.postgresMajorVersion`, or MongoDB).
- Or change `onDuplicate` to `doInsert` when the index is not meant to enforce uniqueness.

## When it may stay

When a null key means "no identity" on purpose: a general-admission ticket with no seat number next to
seated tickets on `(eventId, seatNo)`, where several null-seat rows are legal. A ledger line names
the index and says the null member is intentional. If the index is supposed to hold one row per
combination, the warning is a real defect.

See also the [index of validator codes](./index.md) and [Rules the validator enforces](../validator-rules.md).
