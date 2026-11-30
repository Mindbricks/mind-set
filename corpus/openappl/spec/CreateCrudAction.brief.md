# CreateCrudAction (brief)

**Level:** `section` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [CreateCrudAction.md](./CreateCrudAction.md) · Ontology: [CreateCrudAction in Part 1](../ontology/CreateCrudAction.md)

**Extends:** [BusinessApiAction](./BusinessApiAction.brief.md)

Defines an embedded creation operation for a related data object—typically a child or associated entity—within a Business API.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `childObject` | [`DataObjectName`](./DataObjectName.brief.md) | yes |  |  | Specifies the related data object to be created. |
| `dataClause` | [`ApiAggregateData`](./ApiAggregateData.brief.md)[] | no |  |  | An array of property-value mappings that define what data to write into the new object. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_DATA_OBJECT_NAME_FORMAT`, `DUPLICATE_ASSET_NAME`, `CHILD_CREATE_MISSING_VALUE_SOURCE`, `DATA_OBJECT_NOT_FOUND`

Messages and fixes: the full page.

Example, migration and notes: the full page.
