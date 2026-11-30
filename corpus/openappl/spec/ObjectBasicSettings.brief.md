# ObjectBasicSettings (brief)

**Level:** `section` · **Family:** [ObjectSettings](../ontology/families.md#objectsettings) (domain `DataObject`)

Full page: [ObjectBasicSettings.md](./ObjectBasicSettings.md) · Ontology: [ObjectBasicSettings in Part 1](../ontology/ObjectBasicSettings.md)

Basic configuration for a data object, including its identity, documentation, and deletion strategy.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | A unique identifier for the data object used consistently across generated code, API routes, and documentation. |
| `description` | `Text` | no |  |  | A descriptive explanation of what the data object represents. |
| `frontendDocument` | `Text` | no |  |  | A text based information to inform the frontend developer or frontend AI agent about the data object specific UX behaviour of the data object logic based |
| `useSoftDelete` | `Boolean` | no | `true` |  | Overrides the default data model setting to enable or disable soft deletion for this object. |
| `virtual` | `Boolean` | no | `false` |  | Declares a response-only (virtual) data object. |
| `publishDbEvents` | `Boolean` | no | `true` |  | Whether a write to this object publishes its row-level Kafka events: the db events `<serviceCodename>-dbevent-<object>-{created\|updated\|deleted}` |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
