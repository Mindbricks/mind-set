# ScopedRoleDeny (brief)

**Level:** `subsection` · **Family:** [GraphServiceLayer](../ontology/families.md#graphservicelayer) (domain `Service`)

Full page: [ScopedRoleDeny.md](./ScopedRoleDeny.md) · Ontology: [ScopedRoleDeny in Part 1](../ontology/ScopedRoleDeny.md)

Explicit denies of a ScopedRolePermissionSpec.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `scopeEdge` | `String` | no |  |  | Relationship type from the subject to ANY declared scope node reachable from the resource that denies (e.g. `BLOCKED_FROM`), whatever the precedence picked. |
| `grantEdge` | `String` | no |  |  | `graph` grant mode only: relationship type from the picked role node to the permission node that denies even when the role also has the grant edge (e.g. |

## Constraints

No rule beyond the property types is attributed to this pattern.
