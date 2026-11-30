# GraphQuerySpec (brief)

**Level:** `subsection` · **Family:** [GraphServiceLayer](../ontology/families.md#graphservicelayer) (domain `Service`)

Full page: [GraphQuerySpec.md](./GraphQuerySpec.md) · Ontology: [GraphQuerySpec in Part 1](../ontology/GraphQuerySpec.md)

The discriminated type-specific payload of a GraphQuery, keyed by `GraphQuery.type` (docs/ADR-graph-database-layer.md §8b).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `reachableNodes` | [`ReachableNodesSpec`](./ReachableNodesSpec.brief.md) | no |  |  | Active when `type` is `reachableNodes` (ReachableNodesSpec). |
| `effectivePermission` | [`EffectivePermissionSpec`](./EffectivePermissionSpec.brief.md) | no |  |  | Active when `type` is `effectivePermission` (EffectivePermissionSpec). |
| `permissionExplain` | [`PermissionExplainSpec`](./PermissionExplainSpec.brief.md) | no |  |  | Active when `type` is `permissionExplain` (PermissionExplainSpec). |
| `ancestors` | [`HierarchyTraversalSpec`](./HierarchyTraversalSpec.brief.md) | no |  |  | Active when `type` is `ancestors` (HierarchyTraversalSpec). |
| `descendants` | [`HierarchyTraversalSpec`](./HierarchyTraversalSpec.brief.md) | no |  |  | Active when `type` is `descendants` (HierarchyTraversalSpec). |
| `shortestPath` | [`ShortestPathSpec`](./ShortestPathSpec.brief.md) | no |  |  | Active when `type` is `shortestPath` (ShortestPathSpec). |
| `neighborhood` | [`NeighborhoodSpec`](./NeighborhoodSpec.brief.md) | no |  |  | Active when `type` is `neighborhood` (NeighborhoodSpec). |
| `recommendation` | [`RecommendationSpec`](./RecommendationSpec.brief.md) | no |  |  | Active when `type` is `recommendation` (RecommendationSpec). |
| `custom` | [`CustomGraphQuerySpec`](./CustomGraphQuerySpec.brief.md) | no |  |  | Active when `type` is `custom` — the bring-your-own-Cypher escape hatch (CustomGraphQuerySpec). |
| `scopedRolePermission` | [`ScopedRolePermissionSpec`](./ScopedRolePermissionSpec.brief.md) | no |  |  | Active when `type` is `scopedRolePermission` (ScopedRolePermissionSpec). |
| `scopedRoleExplain` | [`ScopedRolePermissionSpec`](./ScopedRolePermissionSpec.brief.md) | no |  |  | Active when `type` is `scopedRoleExplain` (ScopedRolePermissionSpec, the same spec shape as `scopedRolePermission`). |

## Constraints

No rule beyond the property types is attributed to this pattern.
