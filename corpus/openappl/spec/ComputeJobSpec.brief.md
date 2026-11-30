# ComputeJobSpec (brief)

**Level:** `section` · **Family:** [ComputeJob](../ontology/families.md#computejob) (domain `Service`)

Full page: [ComputeJobSpec.md](./ComputeJobSpec.md) · Ontology: [ComputeJobSpec in Part 1](../ontology/ComputeJobSpec.md)

The discriminated type-specific payload of a ComputeJob, keyed by `ComputeJob.type` (§3).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `aiInference` | [`AiInferenceSpec`](./AiInferenceSpec.brief.md) | no |  |  | Active when `type` is `ai-inference` (AiInferenceSpec). |
| `batchTransform` | [`BatchTransformSpec`](./BatchTransformSpec.brief.md) | no |  |  | Active when `type` is `batch-transform` (BatchTransformSpec). |
| `indexing` | [`IndexingSpec`](./IndexingSpec.brief.md) | no |  |  | Active when `type` is `indexing` (IndexingSpec). |
| `mediaProcessing` | [`MediaProcessingSpec`](./MediaProcessingSpec.brief.md) | no |  |  | Active when `type` is `media-processing` (MediaProcessingSpec). |
| `optimization` | [`OptimizationSpec`](./OptimizationSpec.brief.md) | no |  |  | Active when `type` is `optimization` (OptimizationSpec). |
| `simulation` | [`SimulationSpec`](./SimulationSpec.brief.md) | no |  |  | Active when `type` is `simulation` (SimulationSpec). |
| `riskCalculation` | [`RiskCalculationSpec`](./RiskCalculationSpec.brief.md) | no |  |  | Active when `type` is `risk-calculation` (RiskCalculationSpec). |
| `cryptoBatch` | [`CryptoBatchSpec`](./CryptoBatchSpec.brief.md) | no |  |  | Active when `type` is `crypto-batch` (CryptoBatchSpec). |
| `custom` | [`CustomSpec`](./CustomSpec.brief.md) | no |  |  | Active when `type` is `custom` — the bring-your-own-code escape hatch (CustomSpec, §12). |

## Constraints

No rule beyond the property types is attributed to this pattern.
