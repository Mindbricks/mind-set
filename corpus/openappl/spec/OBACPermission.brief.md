# OBACPermission (brief)

**Level:** `section` · **Family:** [AccessControl](../ontology/families.md#accesscontrol) (domain `ProjectAuthentication`)

Full page: [OBACPermission.md](./OBACPermission.md) · Ontology: [OBACPermission in Part 1](../ontology/OBACPermission.md)

Configuration for Object-Based Access Control (OBAC), which restricts access to specific data objects based on object ownership or association.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `objectBasedPermissionsIsActive` | `Boolean` | no | `false` |  | A boolean value that enables object-level permission checks. |
| `dataObjects` | [`DataObjectName`](./DataObjectName.brief.md)[] | no |  |  | An array of data object names to which object-level permissions will apply. |

## Constraints

`INVALID_DATA_OBJECT_NAME_FORMAT`

Messages and fixes: the full page.
