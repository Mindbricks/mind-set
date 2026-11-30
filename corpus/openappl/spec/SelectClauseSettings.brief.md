# SelectClauseSettings (brief)

**Level:** `section` · **Family:** [BusinessApiQuery](../ontology/families.md#businessapiquery) (domain `BusinessApi`)

Full page: [SelectClauseSettings.md](./SelectClauseSettings.md) · Ontology: [SelectClauseSettings in Part 1](../ontology/SelectClauseSettings.md)

Defines which fields are included in the response of a Business API.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `selectProperties` | [`PropRefer`](./PropRefer.brief.md)[] | no |  |  | An array of property names to return in the response. |
| `selectJoins` | [`SelectJoin`](./SelectJoin.brief.md)[] | no |  |  | An array of join definition to a related object with the properties to be selected from the join. |

## Constraints

`INVALID_PROP_REFER_FORMAT`, `DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
