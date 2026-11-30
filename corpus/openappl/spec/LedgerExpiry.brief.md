# LedgerExpiry (brief)

**Level:** `subsection` · **Family:** [ObjectSettings](../ontology/families.md#objectsettings) (domain `DataObject`)

Full page: [LedgerExpiry.md](./LedgerExpiry.md) · Ontology: [LedgerExpiry in Part 1](../ontology/LedgerExpiry.md)

Lot expiry sweep and pre-expiry reminders.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `enabled` | `Boolean` | no | `false` |  | Enables lot expiry for this ledger. |
| `ttl` | `String` | no |  |  | ISO-8601 duration a lot lives from its credit instant (e.g. 'P365D'). |
| `cronExpression` | `String` | no | `"15 2 * * *"` |  | Cron expression for the expire sweep. |
| `batchSize` | `Integer` | no | `500` |  | Maximum lots swept per cron run. |
| `reminderLeadDays` | `Integer` | no |  |  | Days before expiry at which the notifyExpiring job publishes a reminder event. |
| `reminderCron` | `String` | no | `"0 8 * * *"` |  | Cron expression for the notifyExpiring job. |

## Constraints

No rule beyond the property types is attributed to this pattern.
