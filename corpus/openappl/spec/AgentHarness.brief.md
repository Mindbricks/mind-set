# AgentHarness (brief)

**Level:** `chapter` · **Family:** [AgentHarness](../ontology/families.md#agentharness) (domain `AgentHubConfig`)

Full page: [AgentHarness.md](./AgentHarness.md) · Ontology: [AgentHarness in Part 1](../ontology/AgentHarness.md)

An agent harness hosted by agentHub: a long-running, autonomous agent run by an open-source harness runtime (docs/ADR-agent-harness.md).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `harnessBasics` | [`AgentHarnessBasics`](./AgentHarnessBasics.brief.md) | yes |  |  | Identity of the harness: name, description, runtime and whether it is enabled. |
| `modelSettings` | [`AgentHarnessModelSettings`](./AgentHarnessModelSettings.brief.md) | yes |  |  | The model the harness runs on: an agentHub AI provider entry and a model id. |
| `assets` | [`AgentHarnessAssets`](./AgentHarnessAssets.brief.md) | no |  |  | The skills, documents and scripts copied read-only into every session's harness home. |
| `plugins` | [`AgentHarnessPlugin`](./AgentHarnessPlugin.brief.md)[] | no |  |  | Runtime-native plugins installed into this harness's profile when the runner image is built, never per user or per request. |
| `toolSettings` | [`AgentHarnessToolSettings`](./AgentHarnessToolSettings.brief.md) | no |  |  | The project tools the harness may call, served to it by the per-session MCP endpoint and executed as the session owner. |
| `networkSettings` | [`AgentHarnessNetworkSettings`](./AgentHarnessNetworkSettings.brief.md) | no |  |  | Outbound network policy of the sandboxed process: open (the default) or limited to listed hosts. |
| `sessionSettings` | [`AgentHarnessSessionSettings`](./AgentHarnessSessionSettings.brief.md) | no |  |  | Who may start sessions from a frontend and the per-user session, idle and workspace retention limits. |
| `triggers` | [`AgentHarnessTrigger`](./AgentHarnessTrigger.brief.md)[] | no |  |  | Kafka triggers that start a background session of this harness when a matching event arrives. |
| `guardrails` | [`AgentGuardrails`](./AgentGuardrails.brief.md) | no |  |  | Turn guardrails, reusing AgentGuardrails. |

## Constraints

`REQUIRED_FIELD_MISSING`, `DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
