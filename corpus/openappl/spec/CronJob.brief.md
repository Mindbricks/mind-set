# CronJob (brief)

**Level:** `chapter` · **Family:** [CronJob](../ontology/families.md#cronjob) (domain `Service`)

Full page: [CronJob.md](./CronJob.md) · Ontology: [CronJob in Part 1](../ontology/CronJob.md)

A scheduled job of the service: a cron expression that calls one service library function directly (no Business API, no cron controller).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `jobBasics` | [`CronJobBasics`](./CronJobBasics.brief.md) | yes |  |  | What the job is and what it calls (CronJobBasics): its name, description, enabled flag, library function and timeout. |
| `scheduleSettings` | [`CronJobScheduleSettings`](./CronJobScheduleSettings.brief.md) | yes |  |  | When and how often the job runs (CronJobScheduleSettings): the cron expression, its time zone, the run mode and the startup run. |

## Constraints

`REQUIRED_FIELD_MISSING`

Messages and fixes: the full page.
