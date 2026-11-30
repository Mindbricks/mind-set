# AiModelPrice (brief)

**Level:** `subsection` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

Full page: [AiModelPrice.md](./AiModelPrice.md) · Ontology: [AiModelPrice in Part 1](../ontology/AiModelPrice.md)

One model price override for the AI agent cost governor: a model key and its USD prices per 1M input, output, prompt-cache read and prompt-cache write tokens.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `model` | `String` | yes |  |  | Model id or family prefix this price applies to, e.g. 'gpt-4o-mini', 'llama-3.3-70b', 'my-finetune'. |
| `inputPerMTok` | `Double` | yes |  |  | Price in USD per 1,000,000 input (prompt) tokens. 0 for a free/self-hosted model. |
| `outputPerMTok` | `Double` | yes |  |  | Price in USD per 1,000,000 output (completion) tokens. 0 for a free/self-hosted model. |
| `cacheReadPerMTok` | `Double` | no |  |  | Optional price in USD per 1,000,000 prompt-cache read (cache hit) tokens. |
| `cacheWritePerMTok` | `Double` | no |  |  | Optional price in USD per 1,000,000 prompt-cache write tokens (the default 5-minute cache). |

## Constraints

`REQUIRED_FIELD_MISSING`, `VALUE_OUT_OF_RANGE`

Messages and fixes: the full page.
