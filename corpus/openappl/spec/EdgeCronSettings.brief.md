# EdgeCronSettings (brief)

**Level:** `section` · **Family:** [EdgeController](../ontology/families.md#edgecontroller) (domain `Service`)

Full page: [EdgeCronSettings.md](./EdgeCronSettings.md) · Ontology: [EdgeCronSettings in Part 1](../ontology/EdgeCronSettings.md)

Reserved cron settings of an edge controller.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `cronEnabled` | `Boolean` | no | `false` |  | Reserved: setting it to true does NOT schedule the edge function on any language today (validation warns, EDGE_CRON_NOT_SCHEDULED). |
| `cronExpression` | `String` | no |  |  | Reserved, not read by any code generator today (see `cronEnabled`). |

## Constraints

No rule beyond the property types is attributed to this pattern.
