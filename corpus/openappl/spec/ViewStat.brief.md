# ViewStat (brief)

**Level:** `section` · **Family:** [DataView](../ontology/families.md#dataview) (domain `BFFService`)

Full page: [ViewStat.md](./ViewStat.md) · Ontology: [ViewStat in Part 1](../ontology/ViewStat.md)

Defines a statistical aggregation for a DataView.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | The name of the statistic in the DataView result. |
| `childObject` | [`DataObjectName`](./DataObjectName.brief.md) | yes |  |  | The name of the target object to aggregate data from (e.g., orders, sessions, transactions). |
| `parentKey` | [`PropRefer`](./PropRefer.brief.md) | yes |  |  | The key from the main object that groups the stat results. |
| `childKey` | [`PropRefer`](./PropRefer.brief.md) | yes |  |  | The foreign key in the target object used to relate it back to the main object. |
| `select` | [`MScript`](./MScript.brief.md) | no |  |  | An optional MScript filter applied before bucketing. |
| `aggList` | [`AggregateItem`](./AggregateItem.brief.md)[] | no |  |  | The list of AggregateItems to apply on the grouped buckets. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_DATA_OBJECT_NAME_FORMAT`, `INVALID_PROP_REFER_FORMAT`, `DUPLICATE_ASSET_NAME`, `VIEW_STAT_PROPERTY_COLLISION`, `VIEW_STAT_SELECT_FIELD_NOT_IN_CHILD_VIEW`, `VIEW_STAT_SELECT_NOT_LOWERABLE`, `VIEW_STAT_SELECT_UNBOUND_IDENTIFIER`

Messages and fixes: the full page.
