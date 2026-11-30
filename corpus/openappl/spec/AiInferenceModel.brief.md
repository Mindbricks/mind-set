# AiInferenceModel (brief)

**Level:** `subsection` · **Family:** [ComputeJob](../ontology/families.md#computejob) (domain `Service`)

Full page: [AiInferenceModel.md](./AiInferenceModel.md) · Ontology: [AiInferenceModel in Part 1](../ontology/AiInferenceModel.md)

Locates the model an AiInferenceSpec loads. `source` says where it comes from, `format` its serialization, and `ref` the locator (bucket key / hub id / URL).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `source` | `String` | no |  |  | Where the model is loaded from: `bucket\|hub\|hf\|url`. |
| `format` | `String` | no |  |  | Model serialization format: `onnx\|torch\|safetensors`. |
| `ref` | `String` | no |  |  | The locator, interpreted per `source`: a bucket object key, a model-hub id, a Hugging Face repo id, or an HTTPS URL. |

## Constraints

No rule beyond the property types is attributed to this pattern.
