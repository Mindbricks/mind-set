# GraphEdgeProjection (brief)

**Level:** `subsection` · **Family:** [ObjectSettings](../ontology/families.md#objectsettings) (domain `DataObject`)

Full page: [GraphEdgeProjection.md](./GraphEdgeProjection.md) · Ontology: [GraphEdgeProjection in Part 1](../ontology/GraphEdgeProjection.md)

Projects each row of the owning DataObject as a graph relationship.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `relationshipType` | `String` | yes |  |  | The Neo4j relationship type the rows project as, e.g. `CAN_READ`. |
| `from` | [`GraphEdgeEnd`](./GraphEdgeEnd.brief.md) | yes |  |  | The source endpoint of the relationship (GraphEdgeEnd) — the candidate node labels and the property on THIS object whose value keys the source node. |
| `to` | [`GraphEdgeEnd`](./GraphEdgeEnd.brief.md) | yes |  |  | The target endpoint of the relationship (GraphEdgeEnd) — the candidate node labels and the property on THIS object whose value keys the target node. |
| `edgeProperties` | [`PropRefer`](./PropRefer.brief.md)[] | no |  |  | Optional properties of this object copied onto the relationship (PropRefer[]), e.g. ['action','grantedAt']. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_PROP_REFER_FORMAT`

Messages and fixes: the full page.
