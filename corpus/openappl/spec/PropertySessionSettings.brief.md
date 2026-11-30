# PropertySessionSettings (brief)

**Level:** `section` · **Family:** [DataProperty](../ontology/families.md#dataproperty) (domain `DataObject`)

Full page: [PropertySessionSettings.md](./PropertySessionSettings.md) · Ontology: [PropertySessionSettings in Part 1](../ontology/PropertySessionSettings.md)

Defines how this property is populated from the session context when this block is populated.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `sessionParam` | `String` | no |  |  | Specifies the name of the session field to bind to this property. |
| `isOwnerField` | `Boolean` | yes |  |  | Marks this property as the ownership field for the data object. |
| `ownerProvenance` | `OwnerProvenance` | no | `"session"` | `session`, `payload`, `sessionOrInternalPayload` | WHERE the owner column's value comes from. `session` (the default, and the original session rule) means the framework stamps the column from the creating |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`

Messages and fixes: the full page.
