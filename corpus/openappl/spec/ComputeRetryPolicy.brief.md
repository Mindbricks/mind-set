# ComputeRetryPolicy (brief)

**Level:** `section` · **Family:** [ComputeJob](../ontology/families.md#computejob) (domain `Service`)

Full page: [ComputeRetryPolicy.md](./ComputeRetryPolicy.md) · Ontology: [ComputeRetryPolicy in Part 1](../ontology/ComputeRetryPolicy.md)

Retry policy for a ComputeJob in `job` mode (docs/ADR-calculation-layer.md §9).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `maxAttempts` | `Integer` | no |  |  | Maximum number of attempts before the job is considered failed (1 = no retry). |
| `backoff` | `String` | no |  |  | Backoff strategy between attempts (e.g. `fixed`, `linear`, `exponential`). |
| `deadLetter` | `Boolean` | no | `false` |  | When true, a job that exhausts its attempts is routed to the dead-letter sink for later inspection instead of being dropped. |

## Constraints

No rule beyond the property types is attributed to this pattern.
