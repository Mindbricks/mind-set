---
title: CRUD_DELETE_ROUTE_ABSENT
code: CRUD_DELETE_ROUTE_ABSENT
severity: warning
summary: a data object has create, update and read APIs but no way to retire a row
---

# `CRUD_DELETE_ROUTE_ABSENT`

Severity: **warning**. A data object has create, update and read APIs but no way to retire a row.

## What it means

A data object whose API surface is an administered catalogue has no delete. The check fires only
when the object has all three of: a create API, an update API and a read API (get or list), and then
has **no delete API** and **no update API that writes a retirement column** (`isActive`, `isArchived`,
`archived`, `archivedAt`, `isDeleted`, `deletedAt`, `isRetired`, `retiredAt`, `isEnabled`,
`isPublished`). System objects and objects without a create, an update or a read API are not judged.

Rows created through the API can then never be removed through it: every repeated test run and every
sample-data run grows the store, and a test suite cannot clean up after itself.

## How to fix

- Author a [delete API](../../business-apis/delete-api.md) for the object. With `useSoftDelete` (the
  default) it archives the row instead of destroying it.
- Or author an update API whose data clause writes one of the retirement columns above.
- Neither is needed when the rows are meant to be permanent: see the next section.

## When it may stay

When the object is append-only or permanent by design (a catalogue entry that must never disappear, a
record kept for audit). The blueprint has no field to declare that, so the warning is the visible
record of the decision.

A ledger line that keeps it names the object and says "rows are permanent by design", and the tests
of that object use run-unique fixture names instead of expecting to clean up. Do not keep it only to
make the count smaller: an administered object that nobody can retire is usually a missing API.

See also the [index of validator codes](./index.md) and [Rules the validator enforces](../validator-rules.md).
