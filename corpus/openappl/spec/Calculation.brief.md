# Calculation (brief)

**Level:** `section` · **Family:** [ServiceLibrary](../ontology/families.md#servicelibrary) (domain `Service`)

Full page: [Calculation.md](./Calculation.md) · Ontology: [Calculation in Part 1](../ontology/Calculation.md)

A compute *primitive* — the Tier-1 substrate of the compute layer (docs/ADR-calculation-layer.md §1/§5).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | The calculation name. |
| `category` | `CalculationCategory` | yes |  | 10 values, see [CalculationCategory](./Calculation.md#calculationcategory) | The algorithm-taxonomy bucket this calculation belongs to (CalculationCategory). |
| `recipe` | `String` | no |  |  | Optional name of a framework-shipped curated consumer (a tested adapter wrapping a famous crate/package behind a stable contract — §6), e.g. |
| `params` | [`KernelParam`](./KernelParam.brief.md)[] | no |  |  | Ordered list of typed input parameters. |
| `returns` | `KernelValueType` | yes |  | 11 values, see [KernelValueType](./Calculation.md#kernelvaluetype) | The value type the calculation produces (a `KernelValueType` flat value type, e.g. `f64[]`). |
| `execution` | [`CalculationExecution`](./CalculationExecution.brief.md) | no |  |  | How the calculation is executed: inline vs off-thread offload, single vs data-parallel, thread budget, and target device (CalculationExecution). |
| `body` | `Text` | no |  |  | Optional author-supplied MScript implementing the calculation when no shipped `recipe` fits. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`, `DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
