# PermissionTypes (brief)

**Level:** `section` · **Family:** [AccessControl](../ontology/families.md#accesscontrol) (domain `ProjectAuthentication`)

Full page: [PermissionTypes.md](./PermissionTypes.md) · Ontology: [PermissionTypes in Part 1](../ontology/PermissionTypes.md)

Defines the active permission mechanisms in the project.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `roleBasedPermissionsIsActive` | `Boolean` | no | `true` |  | Enables Role-Based Access Control (RBAC) for the project. |
| `userBasedPermissionsIsActive` | `Boolean` | no |  |  | Enables user-specific permission overrides. |
| `userGroupBasedPermissionsIsActive` | `Boolean` | no |  |  | Enables permission control via user groups. |
| `objectBasedPermissionsIsActive` | `Boolean` | no |  |  | Enables Object-Based Access Control (OBAC). |
| `tenantBasedPermissionsIsActive` | `Boolean` | no |  |  | Declared switch for tenant-specific permission profiles, default false. |

## Constraints

No rule beyond the property types is attributed to this pattern.
