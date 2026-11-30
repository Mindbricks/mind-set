# CompositeIndex (brief)

**Level:** `section` · **Family:** [ObjectSettings](../ontology/families.md#objectsettings) (domain `DataObject`)

Full page: [CompositeIndex.md](./CompositeIndex.md) · Ontology: [CompositeIndex in Part 1](../ontology/CompositeIndex.md)

Defines a composite index for a data object.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `indexName` | `String` | yes |  |  | Unique name of the database index. |
| `indexFields` | [`PropRefer`](./PropRefer.brief.md)[] | no |  |  | List of field names that form the composite index. |
| `onDuplicate` | `OnDuplicate` | yes |  | `doUpdate`, `throwError`, `stopOperation`, `doInsert` | Defines the behavior when an insert operation encounters a duplicate key on this index. |
| `nullsNotDistinct` | `Boolean` | no | `false` |  | Opt-in NULL-equal logical keys, default false. |
| `partialWhere` | `Any` | no |  |  | A PARTIAL-index predicate: an equality map from first-level declared property names of the owning data object to scalar literals, e.g. { "isDefault": true }. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_PROP_REFER_FORMAT`, `COMPOSITE_INDEX_NULLS_NOT_DISTINCT_LANGUAGE`, `COMPOSITE_INDEX_NULLS_NOT_DISTINCT_NON_UNIQUE`, `COMPOSITE_INDEX_NULLS_NOT_DISTINCT_TARGET`, `COMPOSITE_INDEX_NULLS_NOT_DISTINCT_VERSION`

Messages and fixes: the full page.
