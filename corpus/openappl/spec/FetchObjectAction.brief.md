# FetchObjectAction (brief)

**Level:** `section` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [FetchObjectAction.md](./FetchObjectAction.md) · Ontology: [FetchObjectAction in Part 1](../ontology/FetchObjectAction.md)

**Extends:** [BusinessApiAction](./BusinessApiAction.brief.md)

Fetches one or more records from a foreign or related data object and stores the result in the context or response.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `targetObject` | [`DataObjectName`](./DataObjectName.brief.md) | yes |  |  | Specifies the name of the foreign data object to fetch data from. |
| `matchValue` | [`MScript`](./MScript.brief.md) | no |  |  | An MScript expression whose result will be used as the key to match against the target object's property. |
| `localKey` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | The property of the target object used for matching — `id`, or any unique/indexed field like `email` or `slug`. |
| `whereClause` | [`MScript`](./MScript.brief.md) | no |  |  | Optional MScript query to define an advanced condition for the fetch. |
| `properties` | [`PropRefer`](./PropRefer.brief.md)[] | no |  |  | An array of field names to include in the result. |
| `isArray` | `Boolean` | no | `false` |  | If true, the action will return a list of objects. |
| `isRequired` | `Boolean` | no | `false` |  | Set to true if you want to use this fetch also for an existince validation. |
| `notFoundMessage` | `String` | no | `null` |  | The message of the 404 a REQUIRED fetch answers when it finds nothing (`isRequired: true`), e.g. `Patient profile not found` instead of the generated |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_DATA_OBJECT_NAME_FORMAT`, `INVALID_PROP_REFER_FORMAT`

Messages and fixes: the full page.

Example, migration and notes: the full page.
