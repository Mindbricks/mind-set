# CronJobScheduleSettings (brief)

**Level:** `section` · **Family:** [CronJob](../ontology/families.md#cronjob) (domain `Service`)

Full page: [CronJobScheduleSettings.md](./CronJobScheduleSettings.md) · Ontology: [CronJobScheduleSettings in Part 1](../ontology/CronJobScheduleSettings.md)

The schedule section of a CronJob (`scheduleSettings`): cron expression, time zone, run mode and the startup run. `runMode` is `always`, `onceEver` or `oncePerStart`.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `cronExpression` | `String` | yes |  |  | When the job fires. |
| `timezone` | `String` | no | `"UTC"` |  | IANA time zone the cron expression is evaluated in, e.g. `Europe/Istanbul`. |
| `runMode` | `CronJobRunMode` | no | `"always"` | `always`, `onceEver`, `oncePerStart` | `always` (default) runs on every tick. `onceEver` runs until one run succeeds, then never again on any replica, across restarts and redeploys (a failed |
| `runOnStartup` | `Boolean` | no | `false` |  | Also run the job once when the service starts, in addition to its schedule: once per start era across all replicas, about 36 seconds after boot when the replica |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`

Messages and fixes: the full page.
