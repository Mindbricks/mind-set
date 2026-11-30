# AnalyticsBinding (brief)

**Level:** `section` · **Family:** [EventStream](../ontology/families.md#eventstream) (domain `Service`)

Full page: [AnalyticsBinding.md](./AnalyticsBinding.md) · Ontology: [AnalyticsBinding in Part 1](../ontology/AnalyticsBinding.md)

[P4 DONE] Binds an EventStream's analytics store + declares rollups.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `provider` | `String` | yes |  |  | Name of the bigLoadProvidersSettings store (engine clickhouse) the analytics rollups are written to. |
| `table` | `String` | no |  |  | The ClickHouse table the raw analytics inserts land in. |
| `rollups` | [`AnalyticsRollup`](./AnalyticsRollup.brief.md)[] | no |  |  | Windowed aggregation definitions (AnalyticsRollup[]) materialized over the stream (density, supply/demand, KPIs). |

## Constraints

`REQUIRED_FIELD_MISSING`, `DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
