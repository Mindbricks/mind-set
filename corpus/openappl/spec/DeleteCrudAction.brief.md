# DeleteCrudAction (brief)

**Level:** `section` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [DeleteCrudAction.md](./DeleteCrudAction.md) · Ontology: [DeleteCrudAction in Part 1](../ontology/DeleteCrudAction.md)

**Extends:** [BusinessApiAction](./BusinessApiAction.brief.md)

Defines an embedded delete operation to remove related records—typically child or connected entities—within a Business API.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `childObject` | [`DataObjectName`](./DataObjectName.brief.md) | yes |  |  | The name of the related data object from which records will be deleted. |
| `whereClause` | [`MScript`](./MScript.brief.md) | yes |  |  | An MScript-based query that defines the selection condition for records to be deleted. |
| `onNoRows` | `BusinessApiActionNoRowsOption` | no | `"ignore"` | `ignore`, `throwError` | What to do when the whereClause matched NO row. `ignore` (default) completes the action with an empty result exactly as before, so an existing blueprint |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_DATA_OBJECT_NAME_FORMAT`, `DATA_OBJECT_NOT_FOUND`

Messages and fixes: the full page.

Example, migration and notes: the full page.
