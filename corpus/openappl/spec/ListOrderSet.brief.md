# ListOrderSet (brief)

**Level:** `subsection` · **Family:** [BusinessApiQuery](../ontology/families.md#businessapiquery) (domain `BusinessApi`)

Full page: [ListOrderSet.md](./ListOrderSet.md) · Ontology: [ListOrderSet in Part 1](../ontology/ListOrderSet.md)

One named row order a list api can switch to per request: the `key` a `listOrderSelector` request value is matched against, and the `sortBy` items that become the order when it matches.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `key` | `String` | yes |  |  | The value of the `listOrderSelector` request parameter that selects this order (for an Enum selector, one of its `enumOptions`). |
| `sortBy` | [`SortByItem`](./SortByItem.brief.md)[] | no |  |  | The row order applied when this set is selected: one or more SortByItem entries over the api's main data object, in priority order. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`, `DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
