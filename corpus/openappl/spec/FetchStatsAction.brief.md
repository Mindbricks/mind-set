# FetchStatsAction (brief)

**Level:** `section` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [FetchStatsAction.md](./FetchStatsAction.md) · Ontology: [FetchStatsAction in Part 1](../ontology/FetchStatsAction.md)

**Extends:** [BusinessApiAction](./BusinessApiAction.brief.md)

An action used to compute inline aggregate statistics (e.g., count, min, max, sum) from a data object.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `targetObject` | [`DataObjectName`](./DataObjectName.brief.md) | yes |  |  | The name of the data object from which statistical metrics will be aggregated. |
| `matchValue` | [`MScript`](./MScript.brief.md) | no |  |  | MScript expression for the value to match on the target object. |
| `localKey` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | The property of the target object to be matched against — `id`, or any indexed field. |
| `whereClause` | [`MScript`](./MScript.brief.md) | no |  |  | Optional MScript query for compound stat filters or joins. |
| `stats` | `String`[] | no |  |  | An array of stat operations like `count`, `sum(price)`, `min(quantity)`, or `max(score)`. |
| `bucketBy` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Optional property reference to group the scoped items and calculate the stat(s) in buckets as an array. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_NO_SPACE`, `INVALID_DATA_OBJECT_NAME_FORMAT`, `INVALID_PROP_REFER_FORMAT`, `FETCH_STATS_SECRET_FIELD`

Messages and fixes: the full page.

Example, migration and notes: the full page.
