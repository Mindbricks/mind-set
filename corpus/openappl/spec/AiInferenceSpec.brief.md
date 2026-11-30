# AiInferenceSpec (brief)

**Level:** `subsection` · **Family:** [ComputeJob](../ontology/families.md#computejob) (domain `Service`)

Full page: [AiInferenceSpec.md](./AiInferenceSpec.md) · Ontology: [AiInferenceSpec in Part 1](../ontology/AiInferenceSpec.md)

Type-specific spec for `ai-inference` ComputeJobs (docs/ADR-calculation-layer.md, Type-specific specs). libraryWrapped: a mature model library does the math; the compiler generates model load, input normalization, batching, timeout, resource profile, result mapping, and fallback — not the model logic.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `model` | [`AiInferenceModel`](./AiInferenceModel.brief.md) | no |  |  | The model to load (AiInferenceModel) — its source, format, and reference. |
| `task` | `String` | no |  |  | Inference task: `classify\|embed\|score\|detect\|transcribe`. |
| `batchSize` | `Integer` | no |  |  | Number of inputs batched per forward pass. |
| `preprocessing` | `String` | no |  |  | Optional preprocessing recipe/spec applied to inputs before inference (free-form String in v1). |
| `device` | `ComputeDevice` | no |  | `cpu`, `gpu` | Target device for inference (ComputeDevice): `cpu` or `gpu`. |
| `fallback` | `String` | no |  |  | Optional fallback behaviour/model when primary inference fails or times out (String in v1). |
| `outputMapping` | `String` | no |  |  | Optional mapping of raw model outputs onto the result summary schema (String/MScript in v1). |

## Constraints

`INVALID_ENUM_VALUE`

Messages and fixes: the full page.
