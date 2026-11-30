# RBACSettingsConfig (brief)

**Level:** `subsection` · **Family:** [AccessControl](../ontology/families.md#accesscontrol) (domain `ProjectAuthentication`)

Full page: [RBACSettingsConfig.md](./RBACSettingsConfig.md) · Ontology: [RBACSettingsConfig in Part 1](../ontology/RBACSettingsConfig.md)

Configuration details for RBAC, including roles, role ID data type, custom role lookups, and multi-role support.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `roleItems` | [`RoleItem`](./RoleItem.brief.md)[] | no |  |  | Defines the list of roles available in the project. |
| `rolePermissions` | [`RolePermission`](./RolePermission.brief.md)[] | no |  |  | Optional SEED of default role-to-permission grants (ADR-native-permission-system §9.1). |
| `customRoleLookups` | [`DataMapItem`](./DataMapItem.brief.md)[] | no |  |  | An optional mapping of custom logical roles and their evaluation logic. |
| `usersHaveMultipleRoles` | `Boolean` | no | `false` |  | Indicates whether users can have multiple roles. |

## Constraints

`DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
