# ViewAggregate (brief)

**Level:** `section` · **Family:** [DataView](../ontology/families.md#dataview) (domain `BFFService`)

Full page: [ViewAggregate.md](./ViewAggregate.md) · Ontology: [ViewAggregate in Part 1](../ontology/ViewAggregate.md)

Defines an aggregate (join) within a DataView that links related objects to the main object, similar to SQL-style joins.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | The property name under which the joined data will be added in the DataView. |
| `childObject` | [`DataObjectName`](./DataObjectName.brief.md) | yes |  |  | The name of the data object being joined (child object). |
| `parentKey` | [`PropRefer`](./PropRefer.brief.md) | yes |  |  | The key field from the main object used to perform the join. |
| `childKey` | [`PropRefer`](./PropRefer.brief.md) | yes |  |  | The key field from the child object that is matched against the parent key. |
| `oneToMany` | `Boolean` | yes |  |  | Specifies whether the relationship is one-to-many (true) or one-to-one (false). |
| `condition` | [`MScript`](./MScript.brief.md) | no |  |  | An MScript condition evaluated on the main object to decide whether this aggregation should be executed. |
| `properties` | [`PropRefer`](./PropRefer.brief.md)[] | no |  |  | The list of property names to extract from the child object. |
| `checkIn` | [`MScript`](./MScript.brief.md) | no |  |  | An MScript condition evaluated on each child record to determine whether it should be included in the final aggregation result. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_DATA_OBJECT_NAME_FORMAT`, `INVALID_PROP_REFER_FORMAT`, `PROPERTY_NOT_FOUND`, `VIEW_AGGREGATE_CHECKIN_SESSION_BOUND`, `VIEW_AGGREGATE_CONDITION_SESSION_BOUND`, `VIEW_AGGREGATE_PROPERTY_COLLISION`, `VIEW_AGGREGATE_RELATION_MISMATCH`

Messages and fixes: the full page.
