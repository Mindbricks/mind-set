# RoleItem (brief)

**Level:** `subsection` · **Family:** [AccessControl](../ontology/families.md#accesscontrol) (domain `ProjectAuthentication`)

Full page: [RoleItem.md](./RoleItem.md) · Ontology: [RoleItem in Part 1](../ontology/RoleItem.md)

Represents a role definition in the RBAC system.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | The display name of the role (e.g., 'grpAdmin', 'editor'). |
| `value` | `Any` | yes |  |  | The internal value of the role, which will be stored in the `roleId` field of the user or session data. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`, `DUPLICATE_ROLE_VALUE`

Messages and fixes: the full page.
