# EnterpriseFieldMapItem (brief)

**Level:** `subsection` · **Family:** [ObjectSettings](../ontology/families.md#objectsettings) (domain `DataObject`)

Full page: [EnterpriseFieldMapItem.md](./EnterpriseFieldMapItem.md) · Ontology: [EnterpriseFieldMapItem in Part 1](../ontology/EnterpriseFieldMapItem.md)

One property↔field binding in an EnterpriseProjection.fieldMap (subsection).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `property` | `String` | yes |  |  | The local DataObject property name this entry binds. |
| `externalField` | `String` | yes |  |  | The platform field name this property maps to (a field of the EnterpriseObject's platformObject, e.g. 'BusinessPartnerName'). |
| `direction` | `EnterpriseFieldDirection` | no | `"in"` | `in`, `out`, `both` | Flow direction for this field, INDEPENDENT of syncMode: `in` (platform → local, read/pull), `out` (local → platform, write-back), `both`. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`

Messages and fixes: the full page.
