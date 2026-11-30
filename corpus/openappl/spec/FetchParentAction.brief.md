# FetchParentAction (brief)

**Level:** `section` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [FetchParentAction.md](./FetchParentAction.md) · Ontology: [FetchParentAction in Part 1](../ontology/FetchParentAction.md)

**Extends:** [BusinessApiAction](./BusinessApiAction.brief.md)

Fetches selected properties from a parent object related to the current object in context.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `parentObject` | [`DataObjectName`](./DataObjectName.brief.md) | yes |  |  | Specifies the parent data object to fetch from. |
| `properties` | [`PropRefer`](./PropRefer.brief.md)[] | no |  |  | List of property names to fetch from the parent object. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_DATA_OBJECT_NAME_FORMAT`, `INVALID_PROP_REFER_FORMAT`, `FETCH_PARENT_FK_UNAVAILABLE_AT_STAGE`

Messages and fixes: the full page.

Example, migration and notes: the full page.
