# SelectJoin (brief)

**Level:** `subsection` · **Family:** [BusinessApiQuery](../ontology/families.md#businessapiquery) (domain `BusinessApi`)

Full page: [SelectJoin.md](./SelectJoin.md) · Ontology: [SelectJoin in Part 1](../ontology/SelectJoin.md)

Select join is a definition object for a join from the main object to another related data object to select additional properties from it.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `joinName` | `String` | yes |  |  | A human readable single code safe word to name the SelectJoin definition. |
| `condition` | [`MScript`](./MScript.brief.md) | no |  |  | An MScript expression evaluates to Boolean and specifies whether this join should be made or not in code level, e.g (this.includeProductData). |
| `joinedDataObject` | [`DataObjectName`](./DataObjectName.brief.md) | yes |  |  | The name of the data object to be joined. |
| `selector` | `String` | no |  |  | The selector defines how the main (operating) object is related to the joined object when more than one relation exists. |
| `properties` | [`PropRefer`](./PropRefer.brief.md)[] | no |  |  | An array of property names to return in the join response. |
| `sortBy` | [`SortByItem`](./SortByItem.brief.md)[] | no |  |  | A sort definition to sort if result fetched by join is an array in case the tarrget has a parental relation with the main object. |
| `topPick` | `Integer` | no |  |  | A number to limit the number of objects in array result fecthed in case the tarrget has a parental relation with the main object. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`, `INVALID_DATA_OBJECT_NAME_FORMAT`, `INVALID_PROP_REFER_FORMAT`, `DUPLICATE_ASSET_NAME`, `PROPERTY_NOT_FOUND`, `SELECT_JOIN_SECRET_COLUMN`

Messages and fixes: the full page.

Example, migration and notes: the full page.
