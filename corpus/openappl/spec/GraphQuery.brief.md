# GraphQuery (brief)

**Level:** `section` · **Family:** [GraphServiceLayer](../ontology/families.md#graphservicelayer) (domain `Service`)

Full page: [GraphQuery.md](./GraphQuery.md) · Ontology: [GraphQuery in Part 1](../ontology/GraphQuery.md)

A declarative graph-traversal query archetype on a service (docs/ADR-graph-database-layer.md §8b).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | The query name. |
| `provider` | `String` | yes |  |  | Name of the graphProvider to run against (must match a projectSettings.graphProvidersSettings.graphProviders[].name). |
| `type` | `GraphQueryType` | yes |  | 11 values, see [GraphQueryType](./GraphQuery.md#graphquerytype) | Selects the curated traversal archetype (GraphQueryType) — which sub-spec under `spec` is active and which Cypher template is compiled. |
| `spec` | [`GraphQuerySpec`](./GraphQuerySpec.brief.md) | no |  |  | The type-specific payload, keyed by `type`. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
