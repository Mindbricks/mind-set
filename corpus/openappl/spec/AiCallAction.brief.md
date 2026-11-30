# AiCallAction (brief)

**Level:** `section` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [AiCallAction.md](./AiCallAction.md) · Ontology: [AiCallAction in Part 1](../ontology/AiCallAction.md)

**Extends:** [BusinessApiAction](./BusinessApiAction.brief.md)

Invokes an AI model such as OpenAI or Anthropic to perform text generation, refinement, classification, or summarization.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `providerName` | `String` | no |  |  | Reference to a project-level AI provider by codeName. |
| `promptTemplate` | [`AIPromptTemplate`](./AIPromptTemplate.brief.md) | yes |  |  | Defines both the static system message and dynamic user message. |
| `isArray` | `Boolean` | yes |  |  | Descriptive: marks an action whose result is a list of items. |
| `responseFormat` | `String` | yes |  |  | Expected format of the model's output: `json` for structured output or `text` for plain text. |
| `responseSchema` | `Text` | no |  |  | JSON Schema (as a JSON string) that the model's reply must validate against - the same form as AIAgent.modelSettings.responseSchema. |
| `model` | `String` | yes |  |  | The identifier of the LLM model to be used, such as `gpt-4`, `claude-3`, or any provider-accessible variant. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`, `AI_CALL_ACTION_MISSING_PROVIDER`, `AI_CALL_RESPONSE_SCHEMA_FORMAT_MISMATCH`, `INVALID_AI_MODEL`

Messages and fixes: the full page.

Example, migration and notes: the full page.
