# ABACDefinititon (brief)

**Level:** `subsection` · **Family:** [AccessControl](../ontology/families.md#accesscontrol) (domain `ProjectAuthentication`)

Full page: [ABACDefinititon.md](./ABACDefinititon.md) · Ontology: [ABACDefinititon in Part 1](../ontology/ABACDefinititon.md)

Defines a single ABAC (Attribute-Based Access Control) rule for a given data object.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | The unique identifier for this ABAC rule. |
| `dataObject` | [`DataObjectName`](./DataObjectName.brief.md) | yes |  |  | The name of the data object to which this ABAC rule applies. |
| `whereClause` | [`MScript`](./MScript.brief.md) | yes |  |  | A BOOLEAN MScript expression over the ABAC decision context — `subject` (the session user), `object` (the candidate record) and `env` — that decides whether |
| `permissions` | `String`[] | no |  |  | A list of permission strings that will be granted when the ABAC rule matches a record. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`, `INVALID_DATA_OBJECT_NAME_FORMAT`, `ABAC_CONDITION_CHECK_ONLY`, `ABAC_DEFINITION_GATES_NOTHING`, `PERMISSION_NOT_FOUND`

Messages and fixes: the full page.
