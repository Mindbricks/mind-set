# ViewBasics (brief)

**Level:** `section` · **Family:** [DataView](../ontology/families.md#dataview) (domain `BFFService`)

Full page: [ViewBasics.md](./ViewBasics.md) · Ontology: [ViewBasics in Part 1](../ontology/ViewBasics.md)

Configuration for a DataView's identity and structure.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | A unique name for the DataView. |
| `isStored` | `Boolean` | yes |  |  | Whether the view is MATERIALISED in Elasticsearch. `true`: an index is built and kept in sync from the source events, and consumers read the joined document |
| `mainObject` | [`DataObjectName`](./DataObjectName.brief.md) | yes |  |  | The primary data object or existing view that the DataView is structured around. |
| `properties` | [`PropRefer`](./PropRefer.brief.md)[] | no |  |  | An array of property names from the main object that should be included in the view's result. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`, `INVALID_DATA_OBJECT_NAME_FORMAT`, `INVALID_PROP_REFER_FORMAT`, `LEDGER_RAW_MINOR_COLUMN_BINDING`

Messages and fixes: the full page.
