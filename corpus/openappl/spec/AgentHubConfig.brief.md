# AgentHubConfig (brief)

**Level:** `module` · **Family:** [AgentHubConfig](../ontology/families.md#agenthubconfig)

Full page: [AgentHubConfig.md](./AgentHubConfig.md) · Ontology: [AgentHubConfig in Part 1](../ontology/AgentHubConfig.md)

Configuration for the AgentHub service — a centralized AI agent management platform.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `hubSettings` | [`AgentHubSettings`](./AgentHubSettings.brief.md) | no |  |  | Hub settings chapter: the hub's core configuration (dynamic agent creation, tool discovery) and the tool sources the hub discovers tools from. |
| `aiAgents` | [`AIAgent`](./AIAgent.brief.md)[] | no |  |  | The hub-hosted AI agents. |
| `harnesses` | [`AgentHarness`](./AgentHarness.brief.md)[] | no |  |  | The hub-hosted agent harnesses (`AgentHarness`, docs/ADR-agent-harness.md): long-running, autonomous, skill-driven agents run by an open-source harness runtime |
| `serviceFiles` | [`ServiceFiles`](./ServiceFiles.brief.md) | no |  |  | Design-time static files of the agentHub service (an optional singular chapter, `ServiceFiles`, the same shape as `service.serviceFiles`). |

## Constraints

`DUPLICATE_ASSET_NAME`, `AGENT_HUB_INVALID_MAX_AGENTS`, `AGENT_HUB_INVALID_REFRESH_INTERVAL`, `AGENT_HUB_REDUNDANT_TOOL_SOURCES`

Messages and fixes: the full page.
