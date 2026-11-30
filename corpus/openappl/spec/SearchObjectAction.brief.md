# SearchObjectAction (brief)

**Level:** `section` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [SearchObjectAction.md](./SearchObjectAction.md) · Ontology: [SearchObjectAction in Part 1](../ontology/SearchObjectAction.md)

**Extends:** [BusinessApiAction](./BusinessApiAction.brief.md)

Searches one or more records from the main data object or a foreign or related data object and stores the result in the context as an id array.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `targetObject` | [`DataObjectName`](./DataObjectName.brief.md) | yes |  |  | Specifies the name of the data object to make the search data from. |
| `keyword` | [`MScript`](./MScript.brief.md) | yes |  |  | An MScript expression whose result will be used as the key to match against the target object's searched properties. |
| `searchProperties` | [`PropRefer`](./PropRefer.brief.md)[] | no |  |  | The properties of the target object used for matching. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_DATA_OBJECT_NAME_FORMAT`, `INVALID_PROP_REFER_FORMAT`, `SEARCH_OBJECT_NO_SEARCH_PROPERTIES`

Messages and fixes: the full page.

Example, migration and notes: the full page.
