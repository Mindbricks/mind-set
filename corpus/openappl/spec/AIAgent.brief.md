# AIAgent (brief)

**Level:** `chapter` · **Family:** [AIAgent](../ontology/families.md#aiagent) (domain `Service`)

Full page: [AIAgent.md](./AIAgent.md) · Ontology: [AIAgent in Part 1](../ontology/AIAgent.md)

Defines a standalone AI agent at the service level.

### Field support matrix

| Field | Status |
| --- | --- |
| agentBasics (name, description, modality, executionMode task/chat/orchestrator) | wired |
| agentBasics.executionMode = 'orchestrator' | wired (supervisor/worker orchestration driven by orchestrationSettings: sequential/parallel step |
| modelSettings (providerName, model, systemPrompt, temperature, maxTokens) | wired |
| modelSettings.responseFormat = 'json' | wired on EVERY provider family (native JSON/structured mode where available, prompt-based emulation |
| modelSettings.responseSchema, strictOutput | wired (schema-validated structured output with bounded repair loop) |
| modelSettings.fallbackProviders | wired (retry with backoff, then fall down the declared provider chain) |
| modelSettings.toolChoice, parallelToolCalls | wired (mapped to each provider's native tool-choice control) |
| modelSettings.reasoningEffort | wired (sent as reasoning_effort to OpenAI-family reasoning models; on Anthropic models it switches |
| modelSettings.contextWindowTokens | wired (context-compaction trigger override) |
| modelSettings.systemPromptSources | wired (fetched into the system message as named context segments; cached per |
| inputSettings.promptTemplate, acceptsUpload, maxFiles | wired (uploads reach the model as image/document content blocks on vision-capable providers) |
| inputSettings.imageBucket, imageKeyFields | wired on nodejs and rust (image input by project bucket reference for runs without a multipart |
| inputSettings.contextSources | wired (fetched per run; variables bind into promptTemplate — without a template they append |
| inputSettings.autoResize / autoConvert | removed (auto-migrated off existing blueprints) |
| outputSettings.responseProperty, postProcess | wired |
| outputSettings.requiresApproval | wired (draft-then-approve: the final output is held as a draft in the 'paused_approval' run state |
| outputSettings.storeTo | removed (auto-migrated off existing blueprints) |
| toolSettings (enableCrudTools, crudScopes, apiTools, agentTools, libraryTools, customTools | wired; list entries are existence-checked at design time |
| toolSettings.approvalRequiredTools | wired (human-in-the-loop: the run pauses BEFORE the tool fires; the hub approval API approves |
| chatSettings.historyStorage, maxHistoryMessages | wired |
| chatSettings.summarizeAfter, pinnedRecentMessages | wired (context compaction: sliding window or recursive summarization with a pinned recent window) |
| chatSettings.refreshSystemPrompt | wired (per-turn re-evaluation vs once-per-instance caching of the whole system message pipeline |
| orchestrationSettings (strategy, maxIterations, completionCondition, orchestrationSteps incl. | wired (durable supervisor/worker graph: steps dispatch as child runs keyed by originKey — idempotent |
| imageSettings / audioSettings / videoSettings | wired |
| customEndpoint | wired (legacy direct-endpoint binding; prefer a 'custom'-type project AI provider) |
| endpointSettings (REST/SSE/basePath/authRequired/chatSurfaces) | wired |
| endpointSettings.guestRateLimit, guardrails.dailyMessageLimit, dailyLimitMessage | wired on nodejs and rust (per-client guest limit and per-user daily turn limit, Redis counters |
| guardrails.maxToolCalls, maxFileSizeMb, timeout, allowedMimeTypes, maxAgentDepth | wired |
| guardrails.maxTokenBudget, maxToolResultChars | wired (cumulative token budget from provider usage feedback; tool-result truncation) |
| guardrails.inputValidation, outputValidation | wired (MScript gates: input rejection is a clean 4xx-style error before any provider call; output |
| guardrails.dailyTokenBudgetPerUser, dailyCostCeilingUsd | wired (per-user/day token and per-tenant/day USD ceilings enforced before every provider call |
| guardrails.logPreviewChars, logMaskFields | wired (configurable redaction of the tool-call audit trail; default 0 = metadata/sizes only |
| evalSettings.evalCases | wired (declared eval suite; executed by the hub's role-gated POST /agents/:agentName/eval runner |
| kafkaControllers (name, topic, groupId, dataMapping, enabled) | wired |

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `approvalExpiryDays` | `Integer` | no |  |  | Agent-level approval expiry in days, shared by approvalRequiredTools and requiresApproval. |
| `agentBasics` | [`AgentBasics`](./AgentBasics.brief.md) | yes |  |  | Core identity and execution mode of the agent, including its name, description, modality, and how it processes requests. |
| `modelSettings` | [`AgentModelSettings`](./AgentModelSettings.brief.md) | yes |  |  | AI provider and model configuration, including the system prompt and optional dynamic prompt sources that inject context into the system message. |
| `inputSettings` | [`AgentInputSettings`](./AgentInputSettings.brief.md) | yes |  |  | Defines how incoming request data is transformed into the agent's prompt or input, including file upload support and dynamic context enrichment. |
| `outputSettings` | [`AgentOutputSettings`](./AgentOutputSettings.brief.md) | no |  |  | Controls how the AI model's response is transformed before returning to the client. |
| `toolSettings` | [`AgentToolSettings`](./AgentToolSettings.brief.md) | no |  |  | Configures which tools the agent can call during execution. |
| `chatSettings` | [`AgentChatSettings`](./AgentChatSettings.brief.md) | no |  |  | Conversation history management settings. |
| `orchestrationSettings` | [`AgentOrchestrationSettings`](./AgentOrchestrationSettings.brief.md) | no |  |  | Multi-agent orchestration configuration. |
| `imageSettings` | [`AgentImageSettings`](./AgentImageSettings.brief.md) | no |  |  | Image generation parameters. |
| `audioSettings` | [`AgentAudioSettings`](./AgentAudioSettings.brief.md) | no |  |  | Audio generation or transcription parameters. |
| `videoSettings` | [`AgentVideoSettings`](./AgentVideoSettings.brief.md) | no |  |  | Video generation parameters. |
| `customEndpoint` | [`AgentCustomEndpoint`](./AgentCustomEndpoint.brief.md) | no |  |  | Custom provider endpoint configuration — binds the agent directly to an OpenAI/Anthropic-compatible endpoint when no project-level AI provider is referenced. |
| `endpointSettings` | [`AgentEndpointSettings`](./AgentEndpointSettings.brief.md) | yes |  |  | Controls how the agent is exposed as an API endpoint, including REST/SSE toggles, path customization, and authentication. |
| `guardrails` | [`AgentGuardrails`](./AgentGuardrails.brief.md) | no |  |  | Safety limits and cost controls including token budgets, timeouts, file size limits, and input/output validation. |
| `evalSettings` | [`AgentEvalSettings`](./AgentEvalSettings.brief.md) | no |  |  | Declarable evaluation suite for the agent: named prompt/assertion cases executed on demand by the hub's role-gated eval runner (POST /agents/{name}/eval). |
| `kafkaControllers` | [`AgentKafkaController`](./AgentKafkaController.brief.md)[] | no |  |  | Kafka-triggered controllers for the agent. |

## Constraints

`REQUIRED_FIELD_MISSING`, `DUPLICATE_ASSET_NAME`, `AGENT_API_TOOL_NOT_ON_HOST_SERVICE`, `AGENT_APPROVAL_EXPIRY_INVALID`, `AGENT_APPROVAL_EXPIRY_LANGUAGE_NOT_SUPPORTED`, `AGENT_CALLBACK_NOT_INSTRUCTED`, `AGENT_CHAT_MANY_API_TOOLS_NO_DELEGATION`, `AGENT_COMPLETION_CONDITION_INEFFECTIVE`, `AGENT_CUSTOM_ENDPOINT_IGNORED`, `AGENT_FIELD_DISCARDED`, `AGENT_ORCHESTRATION_STEPS_MISSING`, `AGENT_ORPHAN`, `AGENT_PROMPT_ENUM_MISSING`, `AGENT_PROMPT_PARAM_MISSING`, `AGENT_PROMPT_TEMPLATE_BARE_IDENTIFIER`, `AGENT_PROVIDER_BINDING_MISSING`, `AGENT_REQUIRED_TOOL_NOT_REGISTERED`, `AGENT_RESPONSE_SCHEMA_EMPTY`, `AGENT_RESPONSE_SCHEMA_FORMAT_MISMATCH`, `AGENT_RESPONSE_SCHEMA_TOO_COMPLEX`, `AGENT_SECTION_INAPPLICABLE`, `AGENT_SURFACE_FLAG_CONTRADICTION`, `AGENT_SURFACE_NOT_DECLARED`, `AGENT_SURFACE_PREREQUISITE_MISSING`, `AGENT_TOOL_CHOICE_WITHOUT_TOOLS`, `VALUE_OUT_OF_RANGE`

Messages and fixes: the full page.

Example, migration and notes: the full page.
