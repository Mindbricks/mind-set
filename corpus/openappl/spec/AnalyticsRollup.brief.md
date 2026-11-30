# AnalyticsRollup (brief)

**Level:** `subsection` · **Family:** [EventStream](../ontology/families.md#eventstream) (domain `Service`)

Full page: [AnalyticsRollup.md](./AnalyticsRollup.md) · Ontology: [AnalyticsRollup in Part 1](../ontology/AnalyticsRollup.md)

[P4 DONE] One windowed aggregation materialized over an EventStream into the ClickHouse analytics store as a materialized-view→AggregatingMergeTree. `window` lowers to a CH time-bucket fn; `aggregations` support count() and avg|sum|min|max(<numericField>); `groupBy` fields become extra key columns.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | Rollup identifier (the materialized view / target table suffix). |
| `window` | `String` | no |  |  | The time window for the aggregation, e.g. `1m`, `5m`, `1h`. |
| `groupBy` | `String`[] | no |  |  | Names of the eventSchema fields the aggregation groups by (e.g. geoCell, region). |
| `aggregations` | `String`[] | no |  |  | The aggregation expressions (e.g. `count()`, `avg(speed)`). |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
