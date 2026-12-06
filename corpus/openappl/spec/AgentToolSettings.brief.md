# AgentToolSettings (brief)

**Level:** `section` · **Family:** [AIAgent](../ontology/families.md#aiagent) (domain `Service`)

Full page: [AgentToolSettings.md](./AgentToolSettings.md) · Ontology: [AgentToolSettings in Part 1](../ontology/AgentToolSettings.md)

Configures which tools the agent can invoke during its execution loop.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `enableCrudTools` | `Boolean` | no | `false` |  | When true, auto-generates tool definitions from the service's DataObjects, exposing create/read/update/delete/list operations. |
| `crudScopes` | `String` | no |  |  | Comma-separated allow-list of DataObject names to expose as CRUD tools. |
| `apiTools` | `String` | no |  |  | Comma-separated list of BusinessApi names to expose as callable tools. |
| `m2mTools` | `String` | no |  |  | Comma-separated SUBSET of apiTools that must execute over a MACHINE (M2M) identity instead of the caller's own. |
| `agentTools` | `String` | no |  |  | Comma-separated list of other AI agent names to expose as tools. |
| `libraryTools` | `String` | no |  |  | Comma-separated list of service library function names to expose as tools. |
| `customTools` | [`AgentCustomTool`](./AgentCustomTool.brief.md)[] | no |  |  | Custom tool definitions with explicit name, description, JSON Schema parameters, and a handler function reference. |
| `integrationTools` | [`AgentIntegrationToolConfig`](./AgentIntegrationToolConfig.brief.md)[] | no |  |  | Integration providers to expose as agent tools. |
| `approvalRequiredTools` | `String` | no |  |  | Comma-separated list of TOOL names (as registered on the agent's tool registry) that require HUMAN APPROVAL before they execute. |
| `selfApprovalTools` | `String` | no |  |  | Comma-separated list of TOOL names (registered names, as in approvalRequiredTools) that the run's OWN user must confirm before they execute: end-user human |
| `enableBatchApiCall` | `Boolean` | no | `false` |  | When true, the agent also gets the built-in `batch_api_call` tool: one tool call that runs up to guardrails.maxToolCalls (default 25, never more than 50) calls |

## Constraints

`DUPLICATE_ASSET_NAME`, `AGENT_M2M_TOOL_API_NOT_M2M_ALLOWED`, `AGENT_M2M_TOOL_NOT_IN_API_TOOLS`, `AGENT_SELF_APPROVAL_TOOL_ALSO_OPERATOR`, `AGENT_TOOL_AMBIGUOUS`, `UNKNOWN_AGENT_TOOL`, `UNKNOWN_APPROVAL_TOOL`, `UNKNOWN_SELF_APPROVAL_TOOL`

Messages and fixes: the full page.
