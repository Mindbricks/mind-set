# IndexingSpec (brief)

**Level:** `subsection` · **Family:** [ComputeJob](../ontology/families.md#computejob) (domain `Service`)

Full page: [IndexingSpec.md](./IndexingSpec.md) · Ontology: [IndexingSpec in Part 1](../ontology/IndexingSpec.md)

Type-specific spec for `indexing` ComputeJobs — the AI-native-app workhorse: chunk → embed → write index. libraryWrapped + generated pipeline: the intended compiler contract includes the loader, chunking, metadata, embed adapter, vector write, dedup, retry, and reindex.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `source` | `String` | no |  |  | The source of documents to index (a DataObject, bucket, or external corpus — String in v1). |
| `chunking` | [`IndexingChunking`](./IndexingChunking.brief.md) | no |  |  | Chunking configuration (strategy/size/overlap) — IndexingChunking. |
| `metadataExtraction` | `String` | no |  |  | Optional metadata-extraction rules attached to each chunk (String/MScript in v1). |
| `embed` | `String` | no |  |  | How chunks are embedded — delegates to an `ai-inference` embed task or a provider (String in v1; a delegated-spec reference is a later-wave refinement). |
| `indexTarget` | `String` | no |  |  | Where vectors/index entries are written: `elasticsearch\|opensearch\|vector`. |
| `writeMode` | `String` | no |  |  | `upsert\|rebuild`. |
| `dedup` | `Boolean` | no |  |  | When true, duplicate chunks are de-duplicated before write. |

## Constraints

No rule beyond the property types is attributed to this pattern.
