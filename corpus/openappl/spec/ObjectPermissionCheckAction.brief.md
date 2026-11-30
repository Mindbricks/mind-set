# ObjectPermissionCheckAction (brief)

**Level:** `section` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [ObjectPermissionCheckAction.md](./ObjectPermissionCheckAction.md) · Ontology: [ObjectPermissionCheckAction in Part 1](../ontology/ObjectPermissionCheckAction.md)

**Extends:** [BusinessApiAction](./BusinessApiAction.brief.md)

Performs a permission check scoped to a specific object instance.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `permissionName` | `String`[] | no |  |  | The name of the permission that the user must possess on the resolved object instance. |
| `readObjectIdFrom` | [`MScript`](./MScript.brief.md) | yes |  |  | An MScript expression that evaluates to the ID of the specific instance whose permissions should be checked. |
| `checkType` | `ApiCheckType` | yes |  | `storedCheck`, `liveCheck` | Specifies how the result of the check is handled. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`, `PERMISSION_NOT_FOUND`

Messages and fixes: the full page.

Example, migration and notes: the full page.
