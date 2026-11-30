# WriteToElasticLogAction (brief)

**Level:** `section` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [WriteToElasticLogAction.md](./WriteToElasticLogAction.md) · Ontology: [WriteToElasticLogAction in Part 1](../ontology/WriteToElasticLogAction.md)

**Extends:** [BusinessApiAction](./BusinessApiAction.brief.md)

BusinessApiAction that appends an object to a declared ElasticLog by name.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `logName` | `String` | yes |  |  | The name of the target ElasticLog (must match a projectSettings.elasticLogsSettings.elasticLogs[].name). |
| `logObject` | [`MScript`](./MScript.brief.md) | yes |  |  | An MScript expression evaluating to the object to append to the log. |

## Constraints

`REQUIRED_FIELD_MISSING`, `ELASTIC_LOG_NAME_REQUIRED`, `ELASTIC_LOG_OBJECT_REQUIRED`

Messages and fixes: the full page.
