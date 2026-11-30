# RolePermission (brief)

**Level:** `subsection` · **Family:** [AccessControl](../ontology/families.md#accesscontrol) (domain `ProjectAuthentication`)

Full page: [RolePermission.md](./RolePermission.md) · Ontology: [RolePermission in Part 1](../ontology/RolePermission.md)

A single SEED role-to-permission binding (ADR-native-permission-system §9.1).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `role` | `String` | yes |  |  | The role this binding grants permissions to. |
| `permissions` | `String`[] | no |  |  | The list of permission names granted to the role. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`, `PERMISSION_NOT_FOUND`, `ROLE_NOT_FOUND`

Messages and fixes: the full page.
