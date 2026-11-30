# ApiAggregateData (brief)

**Level:** `subsection` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [ApiAggregateData.md](./ApiAggregateData.md) · Ontology: [ApiAggregateData in Part 1](../ontology/ApiAggregateData.md)

Defines a single property-value pair used to populate a related data object during an aggregated operation.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `dataProperty` | [`PropRefer`](./PropRefer.brief.md) | yes |  |  | The name of the target property on the child object that will be set during the operation. |
| `dataValue` | [`MScript`](./MScript.brief.md) | yes |  |  | The MScript expression or static value used to assign a value to the specified property. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_PROP_REFER_FORMAT`, `DATA_CLAUSE_ALLOWUPDATE_FALSE`

Messages and fixes: the full page.
