# ComputeJobInput (brief)

**Level:** `section` · **Family:** [ComputeJob](../ontology/families.md#computejob) (domain `Service`)

Full page: [ComputeJobInput.md](./ComputeJobInput.md) · Ontology: [ComputeJobInput in Part 1](../ontology/ComputeJobInput.md)

Declares a ComputeJob's input source.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `type` | `String` | no |  |  | How the input is delivered to the worker. `bucketRef` (a RemoteBucket/DbBucket object key — the default for large inputs), `inline` (small serializable payloads |
| `schema` | [`DataObjectName`](./DataObjectName.brief.md) | no |  |  | Name of the DataObject the input rows/records conform to (DataObjectName). |

## Constraints

`INVALID_DATA_OBJECT_NAME_FORMAT`

Messages and fixes: the full page.
