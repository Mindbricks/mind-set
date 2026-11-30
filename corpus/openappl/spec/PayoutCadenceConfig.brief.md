# PayoutCadenceConfig (brief)

**Level:** `subsection` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

Full page: [PayoutCadenceConfig.md](./PayoutCadenceConfig.md) · Ontology: [PayoutCadenceConfig in Part 1](../ontology/PayoutCadenceConfig.md)

Per-provider payout scheduling + reserve configuration.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `mode` | `PayoutCadenceMode` | no |  | `on_demand`, `scheduled`, `provider_driven` | How payouts are scheduled. on_demand = framework-driven synchronous call; scheduled = framework-driven cron; provider_driven = provider owns the cadence. |
| `schedule` | `PayoutSchedule` | no |  | `daily`, `weekly`, `monthly` | (mode='scheduled' only) Cadence — daily / weekly / monthly. |
| `reserveDays` | `Integer` | no | `0` |  | Number of days a payout is held before it may be sent. 0 = no hold. |

## Constraints

`INVALID_ENUM_VALUE`

Messages and fixes: the full page.
