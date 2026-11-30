# ComputeJob (brief)

**Level:** `chapter` · **Family:** [ComputeJob](../ontology/families.md#computejob) (domain `Service`)

Full page: [ComputeJob.md](./ComputeJob.md) · Ontology: [ComputeJob in Part 1](../ontology/ComputeJob.md)

A compute *workload* — the primary, headline tier of the compute layer (docs/ADR-calculation-layer.md §2/§3).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `jobBasics` | [`ComputeJobBasics`](./ComputeJobBasics.brief.md) | yes |  |  | The job's scalar identity + lifecycle axes (ComputeJobBasics): name, type (the curated workload archetype), executionMode (`job`\|`serving`), implementationMode |
| `spec` | [`ComputeJobSpec`](./ComputeJobSpec.brief.md) | no |  |  | The type-specific payload, keyed by `type` (§3). |
| `input` | [`ComputeJobInput`](./ComputeJobInput.brief.md) | no |  |  | Declares the job's input source (ComputeJobInput) — typically a bucket reference to a large dataset/file plus the schema it conforms to. |
| `result` | [`ComputeJobResult`](./ComputeJobResult.brief.md) | no |  |  | Declares the job's result shape (ComputeJobResult) — a summary schema (status/metrics, returned in the completion event / job record) plus the artifact format |
| `graphIO` | [`ComputeJobGraphIO`](./ComputeJobGraphIO.brief.md) | no |  |  | Optional graph I/O capability for this ComputeJob (docs/ADR-graph-database-layer.md §12 — the Graph Intelligence hybrid). |
| `resourceProfile` | [`ComputeResourceProfile`](./ComputeResourceProfile.brief.md) | no |  |  | The job's ComputeResourceProfile (§9) — cores/memory/timeout/concurrency/preferred language/GPU. |
| `retryPolicy` | [`ComputeRetryPolicy`](./ComputeRetryPolicy.brief.md) | no |  |  | The job's ComputeRetryPolicy (§9) — attempts, backoff, dead-letter. |

## Constraints

`REQUIRED_FIELD_MISSING`

Messages and fixes: the full page.
