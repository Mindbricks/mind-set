# FetchFromElasticLogAction (brief)

**Level:** `section` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [FetchFromElasticLogAction.md](./FetchFromElasticLogAction.md) · Ontology: [FetchFromElasticLogAction in Part 1](../ontology/FetchFromElasticLogAction.md)

**Extends:** [BusinessApiAction](./BusinessApiAction.brief.md)

BusinessApiAction that queries a declared ElasticLog by name with an Elasticsearch search body and writes the hits to the action context.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `logName` | `String` | yes |  |  | The name of the ElasticLog to query (must match a declared projectSettings.elasticLogsSettings.elasticLogs[].name). |
| `body` | [`MScript`](./MScript.brief.md) | yes |  |  | An MScript expression evaluating to an Elasticsearch search-body object (query / sort / from / size in ES's own format, not the abstract MScript query format). |

## Constraints

`REQUIRED_FIELD_MISSING`, `ELASTIC_LOG_NAME_REQUIRED`

Messages and fixes: the full page.
