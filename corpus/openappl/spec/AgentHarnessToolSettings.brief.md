# AgentHarnessToolSettings (brief)

**Level:** `section` · **Family:** [AgentHarness](../ontology/families.md#agentharness) (domain `AgentHubConfig`)

Full page: [AgentHarnessToolSettings.md](./AgentHarnessToolSettings.md) · Ontology: [AgentHarnessToolSettings in Part 1](../ontology/AgentHarnessToolSettings.md)

The project tools an AgentHarness may call.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `apiTools` | `String` | no |  |  | Comma-separated BusinessApi names exposed as tools (the AIAgent.toolSettings.apiTools vocabulary). |
| `m2mTools` | `String` | no |  |  | Comma-separated SUBSET of apiTools that run over the machine (M2M) identity instead of the session owner's (the AIAgent.toolSettings.m2mTools vocabulary). |
| `agentTools` | `String` | no |  |  | Comma-separated names of design-time AI agents (hub or service) the harness may invoke as tools, registered as `invoke_agent_<name>`. |
| `approvalRequiredTools` | `String` | no |  |  | Comma-separated tool names that pause the session for human approval before they run, through the existing approval flow (`/agent-runs/:runId/approve`). |
| `webTools` | [`AgentHarnessWebTools`](./AgentHarnessWebTools.brief.md) | no |  |  | The platform web tools of the session MCP endpoint (maintainer ruling Q3): `web_search` and `web_fetch_scrape`, each backed by a framework search or scrape |

## Constraints

`AGENT_M2M_TOOL_API_NOT_M2M_ALLOWED`, `AGENT_M2M_TOOL_NOT_IN_API_TOOLS`

Messages and fixes: the full page.
