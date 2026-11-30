# EventStreamEventField (brief)

**Level:** `subsection` · **Family:** [EventStream](../ontology/families.md#eventstream) (domain `Service`)

Full page: [EventStreamEventField.md](./EventStreamEventField.md) · Ontology: [EventStreamEventField in Part 1](../ontology/EventStreamEventField.md)

One field of an EventStream's telemetry schema — a typed column the ingest API validates and the hot store persists.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | The field name as it appears in the ingest body and the hot store column. |
| `type` | `DataTypes` | no | `"String"` | 16 values, see [DataTypes](./EventStreamEventField.md#datatypes) | The field DataType. |
| `required` | `Boolean` | no | `false` |  | When true, the ingestion handler rejects a body missing this field (400). |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
