# ComputeJobBasics (brief)

**Level:** `section` · **Family:** [ComputeJob](../ontology/families.md#computejob) (domain `Service`)

Full page: [ComputeJobBasics.md](./ComputeJobBasics.md) · Ontology: [ComputeJobBasics in Part 1](../ontology/ComputeJobBasics.md)

Defines a compute job's identity, workload type, execution mode and implementation mode.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | The job name. |
| `type` | `ComputeJobType` | yes |  | 9 values, see [ComputeJobType](./ComputeJobBasics.md#computejobtype) | Selects the curated workload archetype (ComputeJobType) — which type-specific spec under `spec` is active and which defaults (category set, libraries |
| `executionMode` | `ExecutionMode` | no | `"job"` | `job`, `serving` | `job` (default) — the async, queued, observable, cancellable, retryable, artifact-producing lifecycle of §2. `serving` — a warm controller that loads the spec's |
| `implementationMode` | `ImplementationMode` | no |  | `libraryWrapped`, `toolOrchestrated`, `generatedNative`, `hybrid` | The explicit library-vs-generate axis (§4): `libraryWrapped` (mature library does the math; generate only loading/batching/marshaling/lifecycle) |
| `parallel` | `ComputeParallel` | no |  | `single`, `data-parallel` | Intra-job parallelism (§8): `single` or `data-parallel`. `data-parallel` wires rayon (Rust) or a thread/process strategy (Python per §8) sized by the resource |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
