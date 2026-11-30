# VideoCustomAnalysis (brief)

**Level:** `subsection` · **Family:** [VideoRoom](../ontology/families.md#videoroom) (domain `Service`)

Full page: [VideoCustomAnalysis.md](./VideoCustomAnalysis.md) · Ontology: [VideoCustomAnalysis in Part 1](../ontology/VideoCustomAnalysis.md)

One domain-specific LLM analysis pass over the room transcript.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | Unique analysis identifier — becomes the insight row's kind. |
| `prompt` | `Text` | yes |  |  | The analysis instruction given to the LLM together with the transcript. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
