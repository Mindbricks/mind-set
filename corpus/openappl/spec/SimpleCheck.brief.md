# SimpleCheck (brief)

**Level:** `unclassified` · **Family:** [Standalone patterns](../ontology/families.md#standalone-patterns)

Full page: [SimpleCheck.md](./SimpleCheck.md) · Ontology: [SimpleCheck in Part 1](../ontology/SimpleCheck.md)

Defines a lightweight conditional validation.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | Identifier for the check logic, used for documentation and traceability. |
| `condition` | [`MScript`](./MScript.brief.md) | yes |  |  | An MScript expression that evaluates to a boolean. |
| `errorMessage` | `String` | yes |  |  | The message shown to the user or logged when the check fails. |
| `errorStatus` | `ErrorStatus` | yes |  | 9 values, see [ErrorStatus](./SimpleCheck.md#errorstatus) | The HTTP status code to be returned when the check fails. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`

Messages and fixes: the full page.
