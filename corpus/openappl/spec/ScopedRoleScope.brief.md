# ScopedRoleScope (brief)

**Level:** `subsection` · **Family:** [GraphServiceLayer](../ontology/families.md#graphservicelayer) (domain `Service`)

Full page: [ScopedRoleScope.md](./ScopedRoleScope.md) · Ontology: [ScopedRoleScope in Part 1](../ontology/ScopedRoleScope.md)

One scope level of a ScopedRolePermissionSpec — where a role can be held (e.g. the project itself, or the workspace the project belongs to).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | Scope name returned in the answer's `scope` column (e.g. `project`, `workspace`). |
| `label` | `String` | yes |  |  | Label of the scope node (e.g. `Workspace`). |
| `pathEdges` | `String`[] | no |  |  | Edge types walked from the resource to reach the scope node, in `direction` (e.g. ['BELONGS_TO']). |
| `minDepth` | `Integer` | no | `0` |  | Minimum hops of that walk (default 0). |
| `maxDepth` | `Integer` | no | `0` |  | Maximum hops of that walk (default 0 = the resource itself; at most 50). |
| `direction` | `ScopedRoleScopeDirection` | no | `"outbound"` | `outbound`, `inbound` | Which way the `pathEdges` walk goes (ScopedRoleScopeDirection): `outbound` (default) follows the edges from the resource, `(r)-[:E*]->(scope)`, for containment |
| `tenantRoot` | `Boolean` | no | `false` |  | Multi-tenant projects: this scope's nodes ARE the tenants (e.g. the workspace of a workspace-per-tenant model). |
| `returnId` | `Boolean` | no | `false` |  | Also return a `<name>Id` column (e.g. `workspaceId`): the id of the nearest node of this scope reachable from the resource, member or not. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`

Messages and fixes: the full page.
