# EnterpriseProjection (brief)

**Level:** `section` · **Family:** [ObjectSettings](../ontology/families.md#objectsettings) (domain `DataObject`)

Full page: [EnterpriseProjection.md](./EnterpriseProjection.md) · Ontology: [EnterpriseProjection in Part 1](../ontology/EnterpriseProjection.md)

Projects a DataObject onto an EnterpriseObject (section, under objectSettings).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `enterpriseModelName` | `String` | yes |  |  | The EnterpriseModel this projection targets — must match an enterpriseHub.enterpriseModels[].modelBasics.name. |
| `enterpriseObjectName` | `String` | yes |  |  | The EnterpriseObject within the model — must match one of that model's enterpriseObjects[].name. |
| `syncMode` | `EnterpriseSyncMode` | no | `"readThrough"` | `readThrough`, `pullMirror` | The READ / STORAGE strategy for this projection. `readThrough`: reads proxy to the platform live, nothing is stored locally. `pullMirror`: the platform |
| `fieldMap` | [`EnterpriseFieldMapItem`](./EnterpriseFieldMapItem.brief.md)[] | no |  |  | Maps this DataObject's properties to the external object's fields. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`, `DUPLICATE_ASSET_NAME`, `UNKNOWN_ENTERPRISE_EXTERNAL_FIELD`, `UNKNOWN_ENTERPRISE_MODEL`, `UNKNOWN_ENTERPRISE_OBJECT`

Messages and fixes: the full page.
