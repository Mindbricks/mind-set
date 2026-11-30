# GraphProjection (brief)

**Level:** `section` · **Family:** [ObjectSettings](../ontology/families.md#objectsettings) (domain `DataObject`)

Full page: [GraphProjection.md](./GraphProjection.md) · Ontology: [GraphProjection in Part 1](../ontology/GraphProjection.md)

Projects a DataObject into a graph database (docs/ADR-graph-database-layer.md §3/§4b/§5).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `provider` | `String` | yes |  |  | Name of the graphProvider this object projects into (must match a projectSettings.graphProvidersSettings.graphProviders[].name). |
| `labels` | `String`[] | no |  |  | Neo4j node labels for the projected node (node mode), e.g. ['Document']. |
| `identity` | [`PropRefer`](./PropRefer.brief.md) | no | `"id"` |  | The node-key property used in `MERGE (n:Label {identity})` (PropRefer, defaults to `id`). |
| `projectedProperties` | [`PropRefer`](./PropRefer.brief.md)[] | no |  |  | Properties COPIED into the node (PropRefer[]). |
| `filterableProperties` | [`PropRefer`](./PropRefer.brief.md)[] | no |  |  | A subset of `projectedProperties` used in WHERE clauses — drives the Neo4j indexes the control plane creates so traversals filter in-graph (§5/§7). |
| `projectsAsEdge` | [`GraphEdgeProjection`](./GraphEdgeProjection.brief.md) | no |  |  | When set, this object's rows project as RELATIONSHIPS rather than vertices (edge mode — e.g. a permissionGrant join/grant table). |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_PROP_REFER_FORMAT`, `GRAPH_LABEL_INVALID`

Messages and fixes: the full page.
