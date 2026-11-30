# GraphProvidersSettings (brief)

**Level:** `section` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

Full page: [GraphProvidersSettings.md](./GraphProvidersSettings.md) · Ontology: [GraphProvidersSettings in Part 1](../ontology/GraphProvidersSettings.md)

Container for graph-database provider configurations (docs/ADR-graph-database-layer.md §1).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `graphProviders` | [`GraphProvider`](./GraphProvider.brief.md)[] | no |  |  | List of configured graph-database providers. |

## Constraints

`DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
