# UpdateCrudAction (brief)

**Level:** `section` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [UpdateCrudAction.md](./UpdateCrudAction.md) · Ontology: [UpdateCrudAction in Part 1](../ontology/UpdateCrudAction.md)

**Extends:** [BusinessApiAction](./BusinessApiAction.brief.md)

Defines an embedded update operation for related data objects—typically child or connected entities—within a Business API.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `childObject` | [`DataObjectName`](./DataObjectName.brief.md) | yes |  |  | The name of the related data object that will be updated. |
| `whereClause` | [`MScript`](./MScript.brief.md) | yes |  |  | An MScript-based query that determines which records in the child object should be updated. |
| `dataClause` | [`ApiAggregateData`](./ApiAggregateData.brief.md)[] | no |  |  | A list of key-value assignments to apply to the matched records. |
| `onNoRows` | `BusinessApiActionNoRowsOption` | no | `"ignore"` | `ignore`, `throwError` | What to do when the whereClause matched NO row. `ignore` (default) completes the action with an empty result exactly as before, so an existing blueprint |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_DATA_OBJECT_NAME_FORMAT`, `DUPLICATE_ASSET_NAME`, `DATA_OBJECT_NOT_FOUND`, `ON_NO_ROWS_ABORTS_API`

Messages and fixes: the full page.

Example, migration and notes: the full page.
