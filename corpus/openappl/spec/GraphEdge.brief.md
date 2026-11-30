# GraphEdge (brief)

**Level:** `section` · **Family:** [GraphServiceLayer](../ontology/families.md#graphservicelayer) (domain `Service`)

Full page: [GraphEdge.md](./GraphEdge.md) · Ontology: [GraphEdge in Part 1](../ontology/GraphEdge.md)

A standalone, graph-only relationship hosted on a service (docs/ADR-graph-database-layer.md §4c).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `relationshipType` | `String` | yes |  |  | The Neo4j relationship type, e.g. `SIMILAR_TO`. |
| `provider` | `String` | yes |  |  | Name of the graphProvider this edge lives in (must match a projectSettings.graphProvidersSettings.graphProviders[].name). |
| `from` | `String` | yes |  |  | The source node label (a projected node label, e.g. `Document`). |
| `to` | `String` | yes |  |  | The target node label (a projected node label, e.g. `Document`). |
| `direction` | `GraphDirection` | yes |  | `outbound`, `inbound`, `undirected` | Orientation of the relationship (GraphDirection): `outbound` / `inbound` / `undirected`. |
| `cardinality` | `GraphCardinality` | yes |  | `OneToOne`, `OneToMany`, `ManyToMany` | The relationship cardinality (GraphCardinality): `OneToOne` / `OneToMany` / `ManyToMany`. |
| `properties` | [`DataProperty`](./DataProperty.brief.md)[] | no |  |  | Optional properties carried on the relationship, declared with the standard DataProperty shape. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
