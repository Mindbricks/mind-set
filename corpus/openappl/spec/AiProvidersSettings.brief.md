# AiProvidersSettings (brief)

**Level:** `section` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

Full page: [AiProvidersSettings.md](./AiProvidersSettings.md) · Ontology: [AiProvidersSettings in Part 1](../ontology/AiProvidersSettings.md)

Container for AI provider configurations — LLM, image, audio, and video backends used by AI agents (`agentHub.aiAgents`), `AiCallAction` business-API actions, and the mcpbff chat surface.

### Runtime helpers callable from your code

| Helper | How your code reaches it | What it does | Languages |
| --- | --- | --- | --- |
| `getAiProviderByName` | `const { getAiProviderByName } = require("common")` | `getAiProviderByName(name, overrides?)` constructs the adapter of a provider declared | nodejs |

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `aiProviders` | [`AiProvider`](./AiProvider.brief.md)[] | no |  |  | List of configured AI providers. |
| `modelPrices` | [`AiModelPrice`](./AiModelPrice.brief.md)[] | no |  |  | Optional model price overrides for the AI agent cost governor. |

## Constraints

`DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
