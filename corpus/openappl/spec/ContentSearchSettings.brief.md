# ContentSearchSettings (brief)

**Level:** `section` · **Family:** [ContentModel](../ontology/families.md#contentmodel) (domain `Service`)

Full page: [ContentSearchSettings.md](./ContentSearchSettings.md) · Ontology: [ContentSearchSettings in Part 1](../ontology/ContentSearchSettings.md)

The search capability of a content model.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `fulltextSearch` | `Boolean` | no | `true` |  | When true (default), the delivery search route serves keyword full-text search over the model's searchable fields and body. |
| `semanticSearch` | `Boolean` | no | `false` |  | When true, searchable content is ALSO embedded (embeddingProviderName) and the search route upgrades to hybrid keyword + semantic ranking. |
| `embeddingProviderName` | `String` | no |  |  | Name of the AI provider (a projectSettings.aiProvidersSettings.aiProviders[].name) used to embed content for semantic search. |

## Constraints

No rule beyond the property types is attributed to this pattern.
