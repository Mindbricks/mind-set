# PropertyRelation (brief)

**Level:** `section` · **Family:** [DataProperty](../ontology/families.md#dataproperty) (domain `DataObject`)

Full page: [PropertyRelation.md](./PropertyRelation.md) · Ontology: [PropertyRelation in Part 1](../ontology/PropertyRelation.md)

Defines the foreign-key relationship for this property to another data object.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `relationName` | `String` | yes |  |  | A single-word, human-readable name that identifies the relationship. |
| `relationTargetObject` | [`DataObjectName`](./DataObjectName.brief.md) | yes |  |  | The name of the data object this property relates to. |
| `relationTargetKey` | [`PropRefer`](./PropRefer.brief.md) | yes |  |  | The property name (usually 'id') in the target object that this property references. |
| `onDeleteAction` | `RelationOnDeleteAction` | yes |  | `doDelete`, `setNull`, `restrict`, `doNothing` | What happens to THIS row when the referenced (parent) row is deleted. |
| `relationIsRequired` | `Boolean` | yes |  |  | Defines whether the relation is mandatory. |
| `dbForeignKey` | `Boolean` | no | `false` |  | Opt-in DATABASE foreign key for this relation column. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_DATA_OBJECT_NAME_FORMAT`, `INVALID_PROP_REFER_FORMAT`

Messages and fixes: the full page.
