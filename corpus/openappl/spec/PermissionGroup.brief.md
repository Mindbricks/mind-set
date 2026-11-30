# PermissionGroup (brief)

**Level:** `subsection` · **Family:** [AccessControl](../ontology/families.md#accesscontrol) (domain `ProjectAuthentication`)

Full page: [PermissionGroup.md](./PermissionGroup.md) · Ontology: [PermissionGroup in Part 1](../ontology/PermissionGroup.md)

Defines a group of permissions under a shared namespace.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `groupName` | `String` | yes |  |  | The unique identifier of the permission group. |
| `permissions` | `String`[] | no |  |  | A list of permission names (strings) defined under this group. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`, `DUPLICATE_GROUP_NAME`, `DUPLICATE_PERMISSION_ACROSS_GROUPS`

Messages and fixes: the full page.
