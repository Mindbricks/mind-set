# PermissionCheckAction (brief)

**Level:** `section` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [PermissionCheckAction.md](./PermissionCheckAction.md) · Ontology: [PermissionCheckAction in Part 1](../ontology/PermissionCheckAction.md)

**Extends:** [BusinessApiAction](./BusinessApiAction.brief.md)

Defines a global permission check that evaluates whether the user holds specific platform or service-level permissions.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `permissionName` | `String` | yes |  |  | The name of the permission that the user must possess. |
| `checkType` | `ApiCheckType` | yes |  | `storedCheck`, `liveCheck` | Specifies how the result of the check should be handled. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `PERMISSION_NOT_FOUND`

Messages and fixes: the full page.

Example, migration and notes: the full page.
