# DataMapSimpleItem (brief)

**Level:** `subsection` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

Full page: [DataMapSimpleItem.md](./DataMapSimpleItem.md) · Ontology: [DataMapSimpleItem in Part 1](../ontology/DataMapSimpleItem.md)

Represents a single key-value pair used in most context.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | The key name for the data item (e.g., a header name or parameter name). |
| `value` | `String` | yes |  |  | The value of the data item, should be deifned as string even it is a number. |
| `secret` | `Boolean` | no | `null` |  | Classifies this entry's value as a deploy secret. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
