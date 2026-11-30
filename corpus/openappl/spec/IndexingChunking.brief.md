# IndexingChunking (brief)

**Level:** `subsection` · **Family:** [ComputeJob](../ontology/families.md#computejob) (domain `Service`)

Full page: [IndexingChunking.md](./IndexingChunking.md) · Ontology: [IndexingChunking in Part 1](../ontology/IndexingChunking.md)

Chunking configuration for an IndexingSpec — how source documents are split into index units.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `strategy` | `String` | no |  |  | Chunking strategy (e.g. `fixed`, `sentence`, `recursive`, `semantic`). |
| `size` | `Integer` | no |  |  | Target chunk size (tokens/characters per chunk). |
| `overlap` | `Integer` | no |  |  | Overlap between adjacent chunks (tokens/characters). |

## Constraints

No rule beyond the property types is attributed to this pattern.
