# FetchFromElasticAction (brief)

**Level:** `section` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [FetchFromElasticAction.md](./FetchFromElasticAction.md) · Ontology: [FetchFromElasticAction in Part 1](../ontology/FetchFromElasticAction.md)

**Extends:** [BusinessApiAction](./BusinessApiAction.brief.md)

Fetches data object data from its elastic search index with a raw elastic search body, and stores a normalized ENVELOPE in the action's context property: `{ items, aggregations, total }`. `items` is the normalized hits array (each entry is the hit's `_source`, and top_hits style aggregations are normalized into it as well), `aggregations` is the elastic aggregation result or null, and `total` is the Elasticsearch total (`hits.total`, as a `{ value }` object or a bare number), falling back to the number of returned items only when the response carries no numeric total.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `targetObject` | [`DataObjectName`](./DataObjectName.brief.md) | yes |  |  | Specifies the name of the data object to make the fetch data from. |
| `body` | [`MScript`](./MScript.brief.md) | yes | `"{\n  // -----------------------------------------\n  // Pag…` |  | An MScript expression which is evaluated a js object representing the elastic search api body. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_DATA_OBJECT_NAME_FORMAT`, `ELASTIC_BODY_USES_MQUERY`, `ELASTIC_TARGET_REQUIRED`

Messages and fixes: the full page.

Example, migration and notes: the full page.
