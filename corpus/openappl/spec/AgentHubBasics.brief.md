# AgentHubBasics (brief)

**Level:** `section` · **Family:** [AgentHubSettings](../ontology/families.md#agenthubsettings) (domain `AgentHubConfig`)

Full page: [AgentHubBasics.md](./AgentHubBasics.md) · Ontology: [AgentHubBasics in Part 1](../ontology/AgentHubBasics.md)

Core settings for the Agent Hub service including dynamic agent creation controls and tool discovery configuration.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `description` | `Text` | no | `"AI Agent Hub"` |  | Human-readable description of the Agent Hub service. |
| `frontendDocument` | `Text` | no |  |  | Module-level UX prompt for MindUI. |
| `enableDynamicAgents` | `Boolean` | no | `false` |  | When true, end-users with the appropriate roles can create, configure, and run their own AI agents at runtime. |
| `dynamicAgentRoles` | `String`[] | no | `[]` |  | Roles allowed to create and manage dynamic agents at runtime. |
| `approvalRoles` | `String`[] | no | `[]` |  | Roles allowed to list and decide human-in-the-loop approvals — paused agent runs (approval-required tools and draft outputs) — via the hub approval API |
| `maxDynamicAgents` | `Integer` | no | `50` |  | Declared runtime dynamic-agent limit, default 50. |
| `toolRefreshIntervalMinutes` | `Integer` | no | `5` |  | How often (in minutes) the hub re-discovers tools from project services. |
| `httpPort` | `Integer` | no |  |  | The HTTP port the generated agentHub service listens on, like a normal service's serviceOptions.httpPort. |

## Constraints

No rule beyond the property types is attributed to this pattern.
