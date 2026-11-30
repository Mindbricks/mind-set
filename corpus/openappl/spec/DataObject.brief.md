# DataObject (brief)

**Level:** `namespace` · **Family:** [DataObject](../ontology/families.md#dataobject)

Full page: [DataObject.md](./DataObject.md) · Ontology: [DataObject in Part 1](../ontology/DataObject.md)

A DataObject is the core building block of a service in OpenAPPL.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `objectSettings` | [`ObjectSettings`](./ObjectSettings.brief.md) | yes |  |  | Settings that define general behavior and characteristics of the data object, such as naming, indexing, visibility, and access options. |
| `properties` | [`DataProperty`](./DataProperty.brief.md)[] | no |  |  | The list of data properties of the data object. |

## Constraints

`REQUIRED_FIELD_MISSING`, `DUPLICATE_ASSET_NAME`, `API_LAYER_FOLDER_NAME_COLLISION`, `DB_LAYER_EXPORT_COLLISION`, `INDEX_NAME_PROJECTION_COLLISION`, `MULTIPLE_AUTOINCREMENT_COLUMNS`, `RESERVED_PROPERTY_NAME`, `RESERVED_SYSTEM_OBJECT_PREFIX`, `RESPONSE_ENVELOPE_NAME_COLLISION`, `SERVICE_MANAGER_NAME_COLLISION`, `SYSTEM_RESERVED_NAME_COLLISION`, `TENANT_MIRROR_COLUMN`

Messages and fixes: the full page.

Example, migration and notes: the full page.
