# GraphServiceLayer (brief)

**Level:** `chapter` · **Family:** [GraphServiceLayer](../ontology/families.md#graphservicelayer) (domain `Service`)

Full page: [GraphServiceLayer.md](./GraphServiceLayer.md) · Ontology: [GraphServiceLayer in Part 1](../ontology/GraphServiceLayer.md)

The service's graph-database surface, namespaced under `service.graphLayer` so the graph collections don't pollute the Service top level (docs/ADR-graph-database-layer.md §4c/§8/§9).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `edges` | [`GraphEdge`](./GraphEdge.brief.md)[] | no |  |  | Standalone graph-only relationships hosted by this service (§4c). |
| `queries` | [`GraphQuery`](./GraphQuery.brief.md)[] | no |  |  | Declarative graph-traversal query archetypes (§8b). |
| `resources` | [`HierarchicalResourceGraph`](./HierarchicalResourceGraph.brief.md)[] | no |  |  | Flagship composite graph patterns (§9). |

## Constraints

`DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
