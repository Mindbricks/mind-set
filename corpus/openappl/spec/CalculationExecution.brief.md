# CalculationExecution (brief)

**Level:** `subsection` · **Family:** [ServiceLibrary](../ontology/families.md#servicelibrary) (domain `Service`)

Full page: [CalculationExecution.md](./CalculationExecution.md) · Ontology: [CalculationExecution in Part 1](../ontology/CalculationExecution.md)

Execution policy for a `Calculation` primitive (docs/ADR-calculation-layer.md §1/§8).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `offload` | `ComputeOffload` | no | `"inline"` | `inline`, `offthread`, `background-job` | Where the call runs: `inline` (on the calling thread — only for cheap, bounded math), `offthread` (dispatched off the request thread via the worker pool — rayon |
| `parallel` | `ComputeParallel` | no | `"single"` | `single`, `data-parallel` | Intra-call parallelism: `single` (one thread) or `data-parallel` (work-stealing map/reduce across cores). |
| `maxThreads` | `Integer` | no |  |  | Optional upper bound on threads this calculation may use when data-parallel. |
| `device` | `ComputeDevice` | no | `"cpu"` | `cpu`, `gpu` | Target compute device: `cpu` (default) or `gpu`. |

## Constraints

`INVALID_ENUM_VALUE`

Messages and fixes: the full page.
