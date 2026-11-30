# ScopedRoleGrant (brief)

**Level:** `subsection` · **Family:** [GraphServiceLayer](../ontology/families.md#graphservicelayer) (domain `Service`)

Full page: [ScopedRoleGrant.md](./ScopedRoleGrant.md) · Ontology: [ScopedRoleGrant in Part 1](../ontology/ScopedRoleGrant.md)

How the role picked by a ScopedRolePermissionSpec becomes a decision. `graph` allows when the role node (`roleLabel`, keyed by `roleKeyProperty` = the role value) has a `grantEdge` to the permission node (`permissionLabel`, keyed by `permissionKeyProperty` = `$permission`), e.g. `(Role {key})-[:CAN]->(Action {key: $permission})`; `roleList` allows when the role is in `allowedRoles` (no `$permission` param); `membership` allows whenever a role was picked.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `mode` | `ScopedRoleGrantMode` | yes |  | `graph`, `roleList`, `membership` | The grant mode (ScopedRoleGrantMode): `graph`, `roleList` or `membership`. |
| `roleLabel` | `String` | no |  |  | `graph` mode (required there): label of the role node (e.g. `Role`). |
| `roleKeyProperty` | `String` | no | `"key"` |  | `graph` mode: the role node property matched against the picked role value (default `key`). |
| `grantEdge` | `String` | no |  |  | `graph` mode (required there): relationship type from the role node to the permission node (e.g. `CAN`). |
| `permissionLabel` | `String` | no |  |  | `graph` mode (required there): label of the permission node (e.g. `Action`). |
| `permissionKeyProperty` | `String` | no | `"key"` |  | `graph` mode: the permission node property matched against `$permission` (default `key`). |
| `allowedRoles` | `String`[] | no |  |  | `roleList` mode (required and non-empty there): the role values that allow (e.g. ['admin','owner']). |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`

Messages and fixes: the full page.
