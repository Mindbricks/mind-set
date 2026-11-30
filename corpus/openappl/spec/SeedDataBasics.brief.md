# SeedDataBasics (brief)

**Level:** `section` · **Family:** [SeedData](../ontology/families.md#seeddata) (domain `Service`)

Full page: [SeedDataBasics.md](./SeedDataBasics.md) · Ontology: [SeedDataBasics in Part 1](../ontology/SeedDataBasics.md)

Identity and upsert policy of one seed record: the target DataObject, the matchBy idempotency key, and the value names that are seeded once and never refreshed.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `dataObject` | [`DataObjectName`](./DataObjectName.brief.md) | yes |  |  | The target DataObject to upsert into. |
| `matchBy` | `String`[] | no |  |  | Property names that identify an existing row (the idempotency key). |
| `insertOnly` | `String`[] | no |  |  | Value names (from `values`) that are seeded ONLY when the row is first inserted and never refreshed on a later boot. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_DATA_OBJECT_NAME_FORMAT`

Messages and fixes: the full page.
