# ListPermissionFilter (brief)

**Level:** `subsection` · **Family:** [BusinessApiQuery](../ontology/families.md#businessapiquery) (domain `BusinessApi`)

Full page: [ListPermissionFilter.md](./ListPermissionFilter.md) · Ontology: [ListPermissionFilter in Part 1](../ontology/ListPermissionFilter.md)

Permission-based filter that operate on list queries before execution.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | A human readable and source-code safe to define the permission filter. |
| `condition` | [`MScript`](./MScript.brief.md) | no |  |  | An optional MScript expression that skips the permission check entirely if it evaluates to false. |
| `permission` | `String` | yes |  |  | The name of the permission that the filter wil be built for |
| `on` | `String` | no |  |  | An optional request-field name carrying the parent/scope object id passed to the native resolver's `compileListFilter(permission, on, …)` for membership-role |
| `ownershipCheck` | `Boolean` | yes |  |  | When true, the L5 ownership fallback applies to the compiled list filter — a row the subject owns is included even when no override/role/membership grants it |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
