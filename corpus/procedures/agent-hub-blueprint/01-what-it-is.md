# AgentHub module authoring, page 1: what AgentHub is, structure

One section page of the AgentHub module procedure. The card [`../agent-hub-blueprint.md`](../agent-hub-blueprint.md) holds the steps and one line
per rule (ids `AH1.<k>` for this page); this page holds the full text. Read it when a step or a
rule of the card sends you here, once per run. "Section N" in the text names a section of the
former single file; the card's section table says which page holds it.

## 1. What AgentHub is

A project-level AI agent service — a dedicated microservice hosting
general-purpose agents accessible across services and directly by clients.
It sits alongside `authentication`, `bffService` and `notificationService`
at the project root.

- **All AI agents in a project belong here.** Agents live under
  `agentHub/aiAgents/<AgentName>`, NEVER under `services/<svc>/aiAgents` —
  that per-service chapter exists only for legacy backward compatibility.
  (`blueprint-authoring.md` section 2 carries the same rule for domain
  authoring.)
- **The hub auto-activates when the first agent is authored.** There is no
  enable flag for the hub itself.
- **`enableDynamicAgents` is NOT the hub's on/off switch.** It governs
  RUNTIME user-created agents (persisted in the `sys_dynamicAgent` table,
  authored by end users through the generated UI, gated by
  `dynamicAgentRoles`; empty = the tenancy's platform operators, i.e.
  `superAdmin` / `saasAdmin` in a multi-tenant project, which has no role
  named `admin` - #5701). Leave it `false` unless user-authored AI
  assistants are part of the product's value proposition; never set it
  "to enable the hub".

### Structural map — how it differs from the generic service shape

Top-level pattern `AgentHubConfig` — two chapters:

| Blueprint path | Pattern | What it holds |
|---|---|---|
| `agentHub/hubSettings/hubBasics` | `AgentHubBasics` | `description`, `frontendDocument`, `enableDynamicAgents`, `dynamicAgentRoles`, `maxDynamicAgents`, `toolRefreshIntervalMinutes` |
| `agentHub/hubSettings/toolSources/<serviceName>` | `AgentHubToolSource` | which services' BusinessApis are exposed as callable tools — `serviceName` (or `"*"`), `includeApis`, `excludeApis` |
| `agentHub/aiAgents/<AgentName>` | `AIAgent` | one named item per agent, composed of the sections below |

Auto-generated system objects are never authored: `sys_agentOverride`,
`sys_dynamicAgent`, `sys_agentExecution`, `sys_toolCatalog`,
`sys_agentConversation` — codegen emits them when the hub builds. The
generated service builds under the system service name **`agentHub`**.
