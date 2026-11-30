# ElasticLogsSettings (brief)

**Level:** `section` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

Full page: [ElasticLogsSettings.md](./ElasticLogsSettings.md) · Ontology: [ElasticLogsSettings in Part 1](../ontology/ElasticLogsSettings.md)

Registry container for the project's ElasticLog declarations (docs/ADR-elastic-log-pattern.md).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `elasticLogs` | [`ElasticLog`](./ElasticLog.brief.md)[] | no |  |  | List of declared ElasticLogs. |

## Constraints

`DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
