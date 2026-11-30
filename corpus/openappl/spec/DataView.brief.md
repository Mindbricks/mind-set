# DataView (brief)

**Level:** `chapter` · **Family:** [DataView](../ontology/families.md#dataview) (domain `BFFService`)

Full page: [DataView.md](./DataView.md) · Ontology: [DataView in Part 1](../ontology/DataView.md)

A DataView defines an aggregated projection of data for the BFF service in OpenAPPL.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `viewBasics` | [`ViewBasics`](./ViewBasics.brief.md) | yes |  |  | Basic metadata and configuration for the DataView, including its name, storage strategy, source object, and selected properties. |
| `aggregates` | [`ViewAggregate`](./ViewAggregate.brief.md)[] | no |  |  | A list of aggregate definitions that perform data joins from related objects, similar to SQL joins. |
| `stats` | [`ViewStat`](./ViewStat.brief.md)[] | no |  |  | A list of statistical calculations performed within the view to enrich it with precomputed analytics. |

## Constraints

`REQUIRED_FIELD_MISSING`, `DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.

Example, migration and notes: the full page.
