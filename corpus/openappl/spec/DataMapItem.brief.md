# DataMapItem (brief)

**Level:** `section` · **Family:** [SeedData](../ontology/families.md#seeddata) (domain `Service`)

Full page: [DataMapItem.md](./DataMapItem.md) · Ontology: [DataMapItem in Part 1](../ontology/DataMapItem.md)

Represents a single key-value pair used in most context.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | The key name for the data item (e.g., a header name or parameter name). |
| `value` | [`MScript`](./MScript.brief.md) | yes |  |  | The value of the data item, defined using MScript to allow dynamic expressions or literals. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`, `CUSTOM_ROLE_LOOKUP_UNSUPPORTED`

Messages and fixes: the full page.
