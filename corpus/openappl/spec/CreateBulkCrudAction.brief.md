# CreateBulkCrudAction (brief)

**Level:** `section` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [CreateBulkCrudAction.md](./CreateBulkCrudAction.md) · Ontology: [CreateBulkCrudAction in Part 1](../ontology/CreateBulkCrudAction.md)

**Extends:** [BusinessApiAction](./BusinessApiAction.brief.md)

Defines a bulk creation operation for multiple related data objects—typically child or associated entities—within a Business API.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `childObject` | [`DataObjectName`](./DataObjectName.brief.md) | yes |  |  | Specifies the related data object to be created in bulk. |
| `objects` | [`MScript`](./MScript.brief.md) | yes |  |  | An MScript expression that evaluates to an array of objects. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_DATA_OBJECT_NAME_FORMAT`, `DATA_OBJECT_NOT_FOUND`

Messages and fixes: the full page.

Example, migration and notes: the full page.
