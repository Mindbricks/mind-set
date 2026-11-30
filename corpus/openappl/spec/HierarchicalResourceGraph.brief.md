# HierarchicalResourceGraph (brief)

**Level:** `section` · **Family:** [GraphServiceLayer](../ontology/families.md#graphservicelayer) (domain `Service`)

Full page: [HierarchicalResourceGraph.md](./HierarchicalResourceGraph.md) · Ontology: [HierarchicalResourceGraph in Part 1](../ontology/HierarchicalResourceGraph.md)

The flagship composite graph pattern (docs/ADR-graph-database-layer.md §9).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | The composite's name. |
| `provider` | `String` | yes |  |  | Name of the graphProvider the composite projects into (must match a projectSettings.graphProvidersSettings.graphProviders[].name). |
| `nodes` | [`DataObjectName`](./DataObjectName.brief.md)[] | no |  |  | The DataObjects projected as node labels (DataObjectName[]), e.g. ['user','group','folder','document']. |
| `edges` | [`HierarchicalEdge`](./HierarchicalEdge.brief.md)[] | no |  |  | The hierarchy/permission edges between the node labels (HierarchicalEdge[]) — CONTAINS / MEMBER_OF / CAN_READ / CAN_EDIT etc. |
| `inheritance` | [`PermissionInheritancePolicy`](./PermissionInheritancePolicy.brief.md) | no |  |  | The PermissionInheritancePolicy that shapes the generated Cypher (flow-down via *0..N, deny-override via negative-path filters, document-level overrides). |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`, `INVALID_DATA_OBJECT_NAME_FORMAT`, `DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
