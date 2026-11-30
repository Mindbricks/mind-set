# HubCustomField (brief)

**Level:** `subsection` · **Family:** [RealtimeHub](../ontology/families.md#realtimehub) (domain `Service`)

Full page: [HubCustomField.md](./HubCustomField.md) · Ontology: [HubCustomField in Part 1](../ontology/HubCustomField.md)

Defines a single field in a custom message type's content schema.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | Field name in the custom message content JSON. |
| `fieldType` | `HubCustomFieldType` | yes |  | 9 values, see [HubCustomFieldType](./HubCustomField.md#hubcustomfieldtype) | Data type of this field. |
| `required` | `Boolean` | no | `false` |  | When true, messages of this custom type must include this field. |
| `description` | `String` | no |  |  | Human-readable description of the field's purpose. |
| `enumValues` | `String` | no |  |  | Comma-separated list of allowed values when fieldType is 'Enum'. |
| `defaultValue` | `String` | no |  |  | Default value for this field if not provided in the message payload. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
