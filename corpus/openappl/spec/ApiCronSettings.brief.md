# ApiCronSettings (brief)

**Level:** `section` · **Family:** [BusinessApiControllers](../ontology/families.md#businessapicontrollers) (domain `BusinessApi`)

Full page: [ApiCronSettings.md](./ApiCronSettings.md) · Ontology: [ApiCronSettings in Part 1](../ontology/ApiCronSettings.md)

Schedules the Business API for periodic execution using a cron expression.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `hasCronController` | `Boolean` | no | `false` |  | Enables or disables the cron controller. |
| `cronExpression` | `String` | no | `"0 * * * *"` |  | Cron expression defining the schedule (e.g., '0 * * * *' for hourly execution). |
| `singleReplica` | `Boolean` | no | `true` |  | Default true: each scheduled tick runs on ONE replica of the service instead of on every replica. |

## Constraints

`CRON_EXPRESSION_ALIAS_UNSUPPORTED`, `CRON_EXPRESSION_INVALID`, `CRON_EXPRESSION_YEAR_DROPPED`

Messages and fixes: the full page.
