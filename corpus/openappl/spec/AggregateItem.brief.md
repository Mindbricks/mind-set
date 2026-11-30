# AggregateItem (brief)

**Level:** `subsection` · **Family:** [DataView](../ontology/families.md#dataview) (domain `BFFService`)

Full page: [AggregateItem.md](./AggregateItem.md) · Ontology: [AggregateItem in Part 1](../ontology/AggregateItem.md)

Defines a single mathematical operation to apply to a group of records within a ViewStat.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | The identifier of the computed metric (e.g., 'orderCount', 'totalAmount'). |
| `aggType` | `AggTypes` | yes |  | `count`, `sum`, `avg`, `min`, `max` | The aggregation operation to perform. |
| `aggField` | [`PropRefer`](./PropRefer.brief.md) | yes |  |  | The field of the target object used in the aggregation (e.g., 'amount', 'id'). |
| `dataType` | `DataTypes` | yes |  | 16 values, see [DataTypes](./AggregateItem.md#datatypes) | The expected data type of the result (e.g., 'Integer', 'Float'). |
| `filterValue` | [`MScript`](./MScript.brief.md) | no |  |  | Optional MScript condition to filter records inside the bucket before applying the operation. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_PROP_REFER_FORMAT`, `AGGREGATE_ITEM_FIELD_NOT_IN_CHILD_VIEW`, `AGGREGATE_ITEM_FILTER_VALUE_NOT_LOWERABLE`, `AGGREGATE_ITEM_FILTER_VALUE_UNBOUND_IDENTIFIER`, `VIEW_STAT_SECRET_AGGFIELD`

Messages and fixes: the full page.
