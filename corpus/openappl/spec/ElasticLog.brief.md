# ElasticLog (brief)

**Level:** `subsection` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

Full page: [ElasticLog.md](./ElasticLog.md) · Ontology: [ElasticLog in Part 1](../ontology/ElasticLog.md)

A single ES-only append log declaration.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | Unique log identifier within the project. |
| `description` | `Text` | no |  |  | An optional human-readable description of what this log records and why. |
| `ownerService` | `String` | no |  |  | Optional name of the service that owns the admin read surface for this log. |
| `timestampField` | `String` | no | `"@timestamp"` |  | Name of the self-owned timestamp field stamped on every appended log line (the ILM / time-range query anchor). |
| `retentionDays` | `Integer` | no | `30` |  | Retention window in days. |
| `fields` | [`ElasticLogField`](./ElasticLogField.brief.md)[] | no |  |  | The mapping fields of this log. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`, `DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
