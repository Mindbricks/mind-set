# LoadShieldBasics (brief)

**Level:** `section` · **Family:** [LoadShield](../ontology/families.md#loadshield) (domain `Service`)

Full page: [LoadShieldBasics.md](./LoadShieldBasics.md) · Ontology: [LoadShieldBasics in Part 1](../ontology/LoadShieldBasics.md)

Defines a load shield's identity, enabled flag and target queue latency.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | Unique load-shield identifier within the service (there is at most one shield per service, so this names the shield in validation messages, generated comments |
| `codeName` | `String` | no |  |  | Optional machine code name override. |
| `description` | `Text` | no |  |  | Optional human-readable description of what this shield protects and why its tier policy looks the way it does. |
| `enabled` | `Boolean` | no | `true` |  | Whether the shield is active (default true). |
| `targetQueueLatencyMs` | `Integer` | no | `5` |  | The CoDel-style queue-wait setpoint in milliseconds — the maximum time a request should sit in the shield's priority queue before the shield considers itself |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
