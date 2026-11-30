# PropertyStaticJoin (brief)

**Level:** `section` · **Family:** [DataProperty](../ontology/families.md#dataproperty) (domain `DataObject`)

Full page: [PropertyStaticJoin.md](./PropertyStaticJoin.md) · Ontology: [PropertyStaticJoin in Part 1](../ontology/PropertyStaticJoin.md)

Static join settings define how this property's value is derived from another data object at the time of creation when this block is populated.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `jointSource` | [`DataObjectName`](./DataObjectName.brief.md) | yes |  |  | The name and optionally the service of the source object from which the value will be joined. |
| `jointRead` | [`PropRefer`](./PropRefer.brief.md) | yes |  |  | The name of the property in the source object whose value will be copied into the current property. |
| `jointSourceKey` | [`PropRefer`](./PropRefer.brief.md) | yes |  |  | The key in the source object used to identify the matching record. |
| `jointForeignKey` | [`PropRefer`](./PropRefer.brief.md) | yes |  |  | The property in the current object used as a reference to the source object (i.e., the foreign key). |
| `defaultValue` | [`MScript`](./MScript.brief.md) | no |  |  | An optional fallback MScript value to use when static join cannot find a source record, or when the joined read value resolves to null/undefined. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_DATA_OBJECT_NAME_FORMAT`, `INVALID_PROP_REFER_FORMAT`, `STATIC_JOIN_SELF_FOREIGN_KEY`

Messages and fixes: the full page.
