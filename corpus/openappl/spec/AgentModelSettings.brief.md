# AgentModelSettings (brief)

**Level:** `section` · **Family:** [AIAgent](../ontology/families.md#aiagent) (domain `Service`)

Full page: [AgentModelSettings.md](./AgentModelSettings.md) · Ontology: [AgentModelSettings in Part 1](../ontology/AgentModelSettings.md)

AI provider and model configuration for the agent.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `providerName` | `String` | no |  |  | Reference to a project-level AI provider by codeName. |
| `model` | `String` | yes |  |  | Provider-specific model name. |
| `systemPrompt` | `Text` | no |  |  | Static system instructions that define the agent's persona, constraints, and output format. |
| `temperature` | `Double` | no |  |  | Controls randomness in model output. |
| `maxTokens` | `Integer` | no |  |  | Maximum number of output tokens per model call (thinking tokens count against it). |
| `responseFormat` | `AgentResponseFormat` | no |  | `text`, `json`, `url`, `binary` | Expected response format: 'text' for plain text, 'json' for structured JSON, 'url' for media URLs, 'binary' for raw binary data. 'json' is wired for EVERY |
| `fallbackProviders` | `String` | no |  |  | Comma-separated ordered list of project-level AI provider names (aiProvidersSettings.aiProviders[].name) to fall back to when the primary provider fails |
| `responseSchema` | `Text` | no |  |  | JSON Schema (as a JSON string) that the agent's final response must validate against. |
| `strictOutput` | `Boolean` | no | `true` |  | Controls what happens when structured output (responseFormat 'json' and/or responseSchema) still fails validation after the bounded repair loop. true (default) |
| `toolChoice` | `String` | no |  |  | Controls how the model may use tools on the first call of a run: 'auto' (default — model decides), 'any' (model MUST call some tool), 'none' (tool calling |
| `parallelToolCalls` | `Boolean` | no | `true` |  | When false, the model is instructed to issue at most ONE tool call per assistant turn (openai parallel_tool_calls:false, anthropic disable_parallel_tool_use). |
| `contextWindowTokens` | `Integer` | no |  |  | Override of the model's context-window size (in tokens) used by the runtime's context compaction — when the estimated conversation size approaches this window |
| `reasoningEffort` | `AgentReasoningEffort` | no | `null` | `none`, `minimal`, `low`, `medium`, `high` | Reasoning effort: 'none', 'minimal', 'low', 'medium' or 'high'. |
| `systemPromptSources` | [`AgentContextSource`](./AgentContextSource.brief.md)[] | no |  |  | Dynamic data sources fetched at runtime and injected into the system prompt as named context segments (appended under a '## Context' block, one segment per |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`, `VALUE_OUT_OF_RANGE`, `DUPLICATE_ASSET_NAME`, `DUPLICATE_FALLBACK_PROVIDER`, `FALLBACK_IS_PRIMARY_PROVIDER`, `INVALID_TOOL_CHOICE`, `LEGACY_AGENT_PROVIDER_FIELD`

Messages and fixes: the full page.
