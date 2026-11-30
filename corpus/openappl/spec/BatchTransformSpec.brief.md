# BatchTransformSpec (brief)

**Level:** `subsection` · **Family:** [ComputeJob](../ontology/families.md#computejob) (domain `Service`)

Full page: [BatchTransformSpec.md](./BatchTransformSpec.md) · Ontology: [BatchTransformSpec in Part 1](../ontology/BatchTransformSpec.md)

Type-specific spec for `batch-transform` ComputeJobs (ETL, imports/exports, data cleaning, report precompute, analytics rebuilds, aggregation over millions of rows). hybrid: the compiler generates the schema map, validation, chunking, parallel exec, progress, error-row capture, and artifact.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `direction` | `String` | no |  |  | Data-flow direction: `import\|export\|internal`. |
| `sourceSchema` | [`DataObjectName`](./DataObjectName.brief.md) | no |  |  | Name of the DataObject describing the input/source records (DataObjectName). |
| `targetSchema` | [`DataObjectName`](./DataObjectName.brief.md) | no |  |  | Name of the DataObject describing the output/target records (DataObjectName). |
| `mapping` | `String` | no |  |  | Field/transform mapping from source to target (String/MScript in v1). |
| `validation` | `String` | no |  |  | Row-level validation rules applied during the transform (String/MScript in v1). |
| `errorRowHandling` | `String` | no |  |  | What to do with rows that fail validation: `collect\|fail\|deadletter`. |
| `chunkSize` | `Integer` | no |  |  | Number of rows processed per chunk for streaming/parallel execution. |
| `aggregation` | [`BatchAggregation`](./BatchAggregation.brief.md) | no |  |  | Optional aggregation spec (groupBy + aggregate functions) applied before write (BatchAggregation). |
| `writeTarget` | `String` | no |  |  | Where the transformed output is written (a DataObject, bucket artifact, or external sink — String in v1). |

## Constraints

`INVALID_DATA_OBJECT_NAME_FORMAT`

Messages and fixes: the full page.
