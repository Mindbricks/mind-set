# PropertyGraphEdge (brief)

**Level:** `section` · **Family:** [DataProperty](../ontology/families.md#dataproperty) (domain `DataObject`)

Full page: [PropertyGraphEdge.md](./PropertyGraphEdge.md) · Ontology: [PropertyGraphEdge in Part 1](../ontology/PropertyGraphEdge.md)

Projects an FK-relation property as a graph edge (docs/ADR-graph-database-layer.md §4a).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `relationshipType` | `String` | yes |  |  | The Neo4j relationship type for the projected edge, e.g. `CONTAINS` or `IN_CATEGORY`. |
| `direction` | `GraphDirection` | no | `"outbound"` | `outbound`, `inbound`, `undirected` | Orientation of the edge relative to the owning node (GraphDirection): `outbound` (owning node → target), `inbound` (target → owning node), or `undirected`. |
| `edgeProperties` | [`PropRefer`](./PropRefer.brief.md)[] | no |  |  | Optional properties of the owning row copied onto the relationship (PropRefer[]). |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_PROP_REFER_FORMAT`

Messages and fixes: the full page.
