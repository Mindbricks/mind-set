# GraphProvider (brief)

**Level:** `subsection` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

Full page: [GraphProvider.md](./GraphProvider.md) · Ontology: [GraphProvider in Part 1](../ontology/GraphProvider.md)

A named graph-database provider configuration.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | Unique provider identifier within the project. |
| `provider` | `GraphDatabaseType` | no | `"neo4j"` | `neo4j` | The graph-database backend type. |
| `configuration` | [`GraphProviderConfig`](./GraphProviderConfig.brief.md) | no |  |  | Connection details for the graph database. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
