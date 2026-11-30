# ListJointFilterSettings (brief)

**Level:** `subsection` · **Family:** [BusinessApiQuery](../ontology/families.md#businessapiquery) (domain `BusinessApi`)

Full page: [ListJointFilterSettings.md](./ListJointFilterSettings.md) · Ontology: [ListJointFilterSettings in Part 1](../ontology/ListJointFilterSettings.md)

The settings definition for a list api to define any joint filter and combine them with an AND or OR operator

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `operator` | `FilterOperator` | no |  | `AND`, `OR` | The combination operator of multi joint filters, will be used if there are more than one joint filter, default value is `AND` |
| `filters` | [`ListJointFilter`](./ListJointFilter.brief.md)[] | no |  |  | The ListJointFilter array to define one or more joint filter to a related object |

## Constraints

`INVALID_ENUM_VALUE`, `DUPLICATE_ASSET_NAME`, `INVALID_SELECTOR_SYNTAX`, `MISSING_JOIN_RELATION`

Messages and fixes: the full page.
