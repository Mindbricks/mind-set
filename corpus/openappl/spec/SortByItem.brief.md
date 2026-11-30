# SortByItem (brief)

**Level:** `subsection` · **Family:** [BusinessApiQuery](../ontology/families.md#businessapiquery) (domain `BusinessApi`)

Full page: [SortByItem.md](./SortByItem.md) · Ontology: [SortByItem in Part 1](../ontology/SortByItem.md)

Sort clause configuration for list operations.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `property` | [`PropRefer`](./PropRefer.brief.md) | yes |  |  | A property reference to define the field that the sort will be done by. |
| `order` | `SortOrder` | yes |  | `asc`, `desc` | The sort order, it should be either asc or desc |
| `name` | `String` | yes |  |  | A human readable code safe name to define the sort item |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`, `INVALID_PROP_REFER_FORMAT`, `PROPERTY_NOT_FOUND`

Messages and fixes: the full page.
