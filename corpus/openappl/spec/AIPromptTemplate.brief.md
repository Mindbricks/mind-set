# AIPromptTemplate (brief)

**Level:** `subsection` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [AIPromptTemplate.md](./AIPromptTemplate.md) · Ontology: [AIPromptTemplate in Part 1](../ontology/AIPromptTemplate.md)

Defines the structure of an AI prompt using a two-part design: a static system-level instruction and a dynamic user message populated via MScript from the current context.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `systemPrompt` | `Text` | yes |  |  | A fixed instruction string that sets the tone or role for the AI model. |
| `userPrompt` | [`MScript`](./MScript.brief.md) | yes |  |  | A dynamic MScript expression that generates the user-facing part of the prompt. |

## Constraints

`REQUIRED_FIELD_MISSING`

Messages and fixes: the full page.
