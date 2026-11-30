# AgentHub module authoring, page 2: agent composition

One section page of the AgentHub module procedure. The card [`../agent-hub-blueprint.md`](../agent-hub-blueprint.md) holds the steps and one line
per rule (ids `AH2.<k>` for this page); this page holds the full text. Read it when a step or a
rule of the card sends you here, once per run. "Section N" in the text names a section of the
former single file; the card's section table says which page holds it.

## 2. Agent composition — canonical sections and field names

Each agent is ONE named item with keyed sections. Exact section and field
names matter — invented names are silently ignored
(`blueprint-authoring.md` section 4); when unsure,
the pattern page `openappl/spec/AIAgent.md` and the sub-pattern pages are
cheaper than a retry.

- **`agentBasics`** — `name` (camelCase), `description`, `executionMode`
  (`task` | `chat` | `orchestrator`), `modality` (`text` default),
  `assignedService` (nullable; a hub agent assigned to a service also
  fans out into that service's agent layer). `assignedService` lives
  INSIDE `agentBasics` — at the agent root it is refused.
- **`modelSettings`** — `providerName`, `model`, `systemPrompt`,
  `temperature`, `maxTokens` (plus `responseFormat`,
  `systemPromptSources` when needed). **`providerName` references a
  project-level AI provider by codename** — it must match an entry in
  `projectSettings/aiProvidersSettings` (`aiProviders[].name`, bound in
  Phase 1); a missing provider entry is a Phase 1 gap to surface, not a
  string to invent. Copy `systemPrompt` from the spec VERBATIM — never
  shorten it. Keep temperature low (0.0-0.3) for deterministic workflow
  agents. Do not hardcode stale model snapshots; use the model the spec
  or the provider entry designates, preferring the provider's current
  generation.
- **`inputSettings`** — `promptTemplate` (MScript, NOT Handlebars: a
  descriptor like `{ "js": "\`Analyze orders for
  ${this.request.body.merchantId}\`" }` — `{{var}}` syntax does not
  work), `contextSources`, `acceptsUpload`, `maxFiles`.
- **`toolSettings`** — `enableCrudTools`, `crudScopes`, `apiTools`,
  `agentTools`, `libraryTools`, `customTools`, `integrationTools`. The
  list-valued fields are **comma-separated strings, not arrays**:
  `apiTools: "getOrder,listOrders"`.
- **`chatSettings`** — chat mode only: `historyStorage` (`"memory"` |
  `"database"` — the field is NOT `storageType`), `maxHistoryMessages`,
  optional `summarizeAfter`, `refreshSystemPrompt`,
  `maxToolResultCharsInHistory`, `retentionDays`. `retentionDays` (days,
  >= 1; unset = keep forever, no default) makes a periodic sweep
  hard-delete conversations idle longer than the window, with their
  messages and runs; it needs `historyStorage: "database"` and a nodejs
  agentHub for now (validation refuses it otherwise). Set it only when the
  spec asks for a retention period. Users can list and delete their own
  conversations of a database-history agent whether or not it is set.
- **`endpointSettings`** — `hasRestEndpoint`, `hasSseEndpoint`,
  `authRequired`, `basePath`. They govern PUBLIC exposure: an agent only
  other services call (through an `AgentCallAction`) can set
  `hasRestEndpoint: false` and stays callable by them on a nodejs agentHub
  (the call carries a verified service token). There is NO `checkRoles` /
  `loginRequired` / `hasStreamEndpoint` here — role gating goes through
  `guardrails.inputValidation` (below).
- **`guardrails`** — `maxTokenBudget` (a SINGLE combined budget — a spec
  giving separate input/output caps sums into it; reaching it after the
  first model turn FINISHES the run with a partial result
  `{ truncated: true, truncatedReason: 'tokenBudget', partial, tokenBudget }`
  instead of failing it), `maxToolCalls`, `maxToolResultChars`,
  `elideToolResultsAfter`, `elideToolResultsOverChars`,
  `maxFileSizeMb`, `timeout` (ms), `inputValidation`, `outputValidation`,
  `allowedMimeTypes`. NOT `maxInputTokens` / `maxOutputTokens` /
  `maxExecutionsPerMinute`.
- **`kafkaControllers`** — event-triggered agents: `name`, `topic`,
  optional `condition`, `dataMapping`, `enabled` (see section 3).

**Role gating on agent endpoints.** Endpoints support only the boolean
`authRequired`. To gate by role, put an MScript check in
`guardrails.inputValidation` — return `true` to allow, any string to
reject with that message:
`{ "js": "['admin', 'superAdmin'].includes(this.session.roleId) || 'Forbidden — admin role required'" }`.
Use role VALUES that actually exist — the built-ins plus
`authentication/accessControl/roleSettings` `roleItems[].value` — never
invent.
