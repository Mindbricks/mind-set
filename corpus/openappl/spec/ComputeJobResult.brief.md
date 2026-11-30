# ComputeJobResult (brief)

**Level:** `section` · **Family:** [ComputeJob](../ontology/families.md#computejob) (domain `Service`)

Full page: [ComputeJobResult.md](./ComputeJobResult.md) · Ontology: [ComputeJobResult in Part 1](../ontology/ComputeJobResult.md)

Declares a ComputeJob's result shape (§2).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `summarySchema` | [`DataObjectName`](./DataObjectName.brief.md) | no |  |  | Name of the DataObject describing the small result summary (status, metrics, counts) carried in the job record / completion event (DataObjectName). |
| `artifact` | `String` | no |  |  | Artifact format for large outputs stored as bucket references (e.g. `parquet`, `csv`, `json`, `png`, `pdf`, `onnx`). |

## Constraints

`INVALID_DATA_OBJECT_NAME_FORMAT`

Messages and fixes: the full page.
