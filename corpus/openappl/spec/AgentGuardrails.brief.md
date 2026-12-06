# AgentGuardrails (brief)

**Level:** `section` · **Family:** [AIAgent](../ontology/families.md#aiagent) (domain `Service`)

Full page: [AgentGuardrails.md](./AgentGuardrails.md) · Ontology: [AgentGuardrails in Part 1](../ontology/AgentGuardrails.md)

Safety limits and cost controls for the agent.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `maxToolCalls` | `Integer` | no | `25` |  | Maximum number of tool invocations allowed per request. |
| `maxTokenBudget` | `Integer` | no |  |  | Maximum total tokens (input + output) allowed per request, cumulative across every provider call of the run (tool loop + structured-output repair loop). |
| `maxToolResultChars` | `Integer` | no | `16000` |  | Maximum size (in characters of the serialized result) a single tool result may occupy in the conversation. |
| `elideToolResultsAfter` | `Integer` | no | `0` |  | Tool-result elision, by count. |
| `elideToolResultsOverChars` | `Integer` | no | `0` |  | Tool-result elision, by size. |
| `maxFileSizeMb` | `Integer` | no | `10` |  | Maximum file size in MB for uploaded files. |
| `timeout` | `Integer` | no | `120000` |  | Maximum execution time in milliseconds for a single agent request. |
| `maxAgentDepth` | `Integer` | no | `3` |  | Maximum agent-as-tool recursion depth. |
| `inputValidation` | [`MScript`](./MScript.brief.md) | no |  |  | MScript expression that validates the request input BEFORE any provider call. |
| `outputValidation` | [`MScript`](./MScript.brief.md) | no |  |  | MScript expression that validates the model's final output before returning/persisting. |
| `dailyTokenBudgetPerUser` | `Integer` | no |  |  | Maximum total tokens (input + output) a single userId may consume per UTC day before this agent refuses to run for it. |
| `dailyCostCeilingUsd` | `Double` | no |  |  | Maximum estimated spend in USD per tenant per UTC day before this agent refuses to run (single-tenant projects, and tenant-less runs, use one global bucket). |
| `costCeilingScope` | `AgentCostCeilingScope` | no |  | `project`, `agent` | Which spend guardrails.dailyCostCeilingUsd is compared with. 'project' (the default, also when empty) compares it with the combined spend of all agents |
| `logPreviewChars` | `Integer` | no | `0` |  | Redaction control for the tool-call AUDIT TRAIL (every tool execution logs an AgentToolCallAudit entry: who/what/tenant/cost/traceId). 0 (default) = WS2 |
| `logMaskFields` | `String` | no |  |  | Comma-separated field names that are masked ('***') at ANY depth inside audit-trail previews when logPreviewChars > 0. |
| `allowedMimeTypes` | `String` | no |  |  | Comma-separated list of allowed MIME types for file uploads. |
| `decisionGate` | [`AgentDecisionGate`](./AgentDecisionGate.brief.md) | no |  |  | An optional calibrated decision gate over this agent's tool calls (AgentDecisionGate). |
| `requiredToolCalls` | `String` | no |  |  | Comma-separated list of TOOL names (as registered on the agent's tool registry - exact, case-sensitive) that MUST each have at least one SUCCESSFUL call |
| `dailyMessageLimit` | `Integer` | no |  |  | Maximum number of USER TURNS (messages a signed-in user sends to this agent) per user per UTC day, counted cluster-wide in Redis. |
| `dailyLimitMessage` | `String` | no |  |  | The user-facing text of the dailyMessageLimit refusal: the problem body's detail on REST / SSE, the reply on a chat surface. |

## Constraints

`INVALID_ENUM_VALUE`, `VALUE_OUT_OF_RANGE`, `AGENT_COST_CEILING_SCOPE_INERT`, `AGENT_COST_CEILING_UNPRICED_MODEL`, `AGENT_EVAL_WITHOUT_COST_CEILING`

Messages and fixes: the full page.
