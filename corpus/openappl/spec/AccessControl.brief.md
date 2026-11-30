# AccessControl (brief)

**Level:** `chapter` · **Family:** [AccessControl](../ontology/families.md#accesscontrol) (domain `ProjectAuthentication`)

Full page: [AccessControl.md](./AccessControl.md) · Ontology: [AccessControl in Part 1](../ontology/AccessControl.md)

Configuration chapter for defining the access control architecture of the project.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `permissionBasics` | [`PermissionBasics`](./PermissionBasics.brief.md) | no |  |  | Defines the core permission vocabulary of the project, including permission groups and named permissions. |
| `roleSettings` | [`RBACSettings`](./RBACSettings.brief.md) | no |  |  | Settings for Role-Based Access Control (RBAC), which defines how roles are assigned to users and how roles are mapped to permissions. |
| `permissionTypes` | [`PermissionTypes`](./PermissionTypes.brief.md) | no |  |  | Specifies which permission application methods are active in the project. |
| `objectBasedSettings` | [`OBACPermission`](./OBACPermission.brief.md) | no |  |  | Settings related to Object-Based Access Control (OBAC). |
| `attributeBasedSettings` | [`AbacPermission`](./AbacPermission.brief.md) | no |  |  | Settings for Attribute-Based Access Control (ABAC). |

## Constraints

No rule beyond the property types is attributed to this pattern.
