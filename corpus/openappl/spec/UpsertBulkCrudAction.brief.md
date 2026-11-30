# UpsertBulkCrudAction (brief)

**Level:** `section` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [UpsertBulkCrudAction.md](./UpsertBulkCrudAction.md) · Ontology: [UpsertBulkCrudAction in Part 1](../ontology/UpsertBulkCrudAction.md)

**Extends:** [BusinessApiAction](./BusinessApiAction.brief.md)

Writes an array of rows into a data object with insert-or-update semantics—the bulk import twin of CreateBulkCrudAction.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `childObject` | [`DataObjectName`](./DataObjectName.brief.md) | yes |  |  | The LOCAL data object the rows are written into. |
| `objects` | [`MScript`](./MScript.brief.md) | yes |  |  | An MScript expression that evaluates to the array of row objects to write, keyed by property name—typically `this.<parsed>.rows` from a FileToDataAction, or any |
| `matchBy` | `String`[] | no |  |  | The property names that identify a stored row: `id`, one `unique` property, or the fields of a declared composite index. |
| `matchMode` | `BulkMatchModes` | no | `"upsert"` | `upsert`, `insert`, `update`, `skipExisting` | One of the BulkMatchModes values: upsert (default), insert, update or skipExisting. |
| `columnPolicies` | [`BulkColumnPolicy`](./BulkColumnPolicy.brief.md)[] | no |  |  | Per-column onExisting policies applied when a matched row is updated. |
| `errorRowHandling` | `ErrorRowHandlings` | no | `"collect"` | `collect`, `fail` | collect (default): a row that fails (no match in update mode, a db refusal, a compute error) is listed under `rejected` and the action continues. fail |
| `emptyCells` | `BulkEmptyCellPolicies` | no | `"write"` | `write`, `skip` | On UPDATE of a matched row, what an empty incoming cell means for a column without its own policy: `write` (default) writes the null, `skip` leaves the stored |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_DATA_OBJECT_NAME_FORMAT`, `DUPLICATE_ASSET_NAME`, `DATA_OBJECT_NOT_FOUND`, `UPSERT_BULK_COLUMN_NOT_UPDATABLE`, `UPSERT_BULK_COMPUTE_ON_HASHED`, `UPSERT_BULK_COMPUTE_VALUE_REQUIRED`, `UPSERT_BULK_DUPLICATE_POLICY`, `UPSERT_BULK_ID_POLICY`, `UPSERT_BULK_MATCH_BY_IGNORED`, `UPSERT_BULK_MATCH_KEY_NOT_UNIQUE`, `UPSERT_BULK_OBJECTS_REQUIRED`, `UPSERT_BULK_POLICY_INERT`, `UPSERT_BULK_POLICY_PROPERTY_REQUIRED`, `UPSERT_BULK_POLICY_VALUE_IGNORED`, `UPSERT_BULK_REMOTE_OBJECT_UNSUPPORTED`, `UPSERT_BULK_UNKNOWN_POLICY_PROPERTY`

Messages and fixes: the full page.

Example, migration and notes: the full page.
