# RBACSettings (brief)

**Level:** `section` · **Family:** [AccessControl](../ontology/families.md#accesscontrol) (domain `ProjectAuthentication`)

Full page: [RBACSettings.md](./RBACSettings.md) · Ontology: [RBACSettings in Part 1](../ontology/RBACSettings.md)

Configuration for Role-Based Access Control (RBAC) within the project.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `rbacIsActive` | `Boolean` | yes |  |  | A boolean value to enable or disable role-based access control (RBAC) in the project. |
| `configuration` | [`RBACSettingsConfig`](./RBACSettingsConfig.brief.md) | no |  |  | The configuration object for RBAC settings. |

## Constraints

`REQUIRED_FIELD_MISSING`, `RBAC_ROLE_NAME_RESERVED`, `ROLE_NAME_NORMALIZED`

Messages and fixes: the full page.
