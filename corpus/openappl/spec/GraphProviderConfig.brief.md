# GraphProviderConfig (brief)

**Level:** `subsection` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

Full page: [GraphProviderConfig.md](./GraphProviderConfig.md) · Ontology: [GraphProviderConfig in Part 1](../ontology/GraphProviderConfig.md)

Graph-database connection credentials and defaults.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `uri` | `String` | yes |  |  | The Bolt connection URI, e.g. `bolt://localhost:7687`, or `neo4j+s://<id>.databases.neo4j.io` for Neo4j Aura. |
| `username` | `String` | yes |  |  | The graph-database username (e.g. `neo4j`). |
| `password` | `String` | yes |  |  | The graph-database password. |
| `database` | `String` | no |  |  | Optional named database within the instance (Neo4j 4+ multi-database). |
| `maxPoolSize` | `Integer` | no |  |  | Optional maximum size of the Bolt connection pool. |

## Constraints

`REQUIRED_FIELD_MISSING`

Messages and fixes: the full page.
