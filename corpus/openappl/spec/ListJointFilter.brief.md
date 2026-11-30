# ListJointFilter (brief)

**Level:** `subsection` · **Family:** [BusinessApiQuery](../ontology/families.md#businessapiquery) (domain `BusinessApi`)

Full page: [ListJointFilter.md](./ListJointFilter.md) · Ontology: [ListJointFilter in Part 1](../ontology/ListJointFilter.md)

ListJointFilter definition object for a joint filter from the main object to another related data object to filter the main list result.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | A human readble single code safe word to name the JointFilter deifnition. |
| `condition` | [`MScript`](./MScript.brief.md) | yes |  |  | An MScript expression evaluates to Boolean and specifies wheather this filtering should be made or not in code level. |
| `joinedDataObject` | [`DataObjectName`](./DataObjectName.brief.md) | yes |  |  | The name of the data object to be joined. |
| `selector` | `String` | yes |  |  | The selector defines how the main (operating) object is related to the joined object when more than one relation exists. |
| `whereClause` | [`MScript`](./MScript.brief.md) | yes |  |  | An Mscript query to select the object id array from th target object. |
| `fuzzyDomainFilters` | [`FuzzyDomainFilter`](./FuzzyDomainFilter.brief.md)[] | no |  |  | Fuzzy filters on the JOINED object (FuzzyDomainFilter): each narrows the joined rows this joint filter selects by `property IN (<qualifying values>)` before |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`, `INVALID_DATA_OBJECT_NAME_FORMAT`, `DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
