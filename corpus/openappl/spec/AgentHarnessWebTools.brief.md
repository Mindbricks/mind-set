# AgentHarnessWebTools (brief)

**Level:** `subsection` · **Family:** [AgentHarness](../ontology/families.md#agentharness) (domain `AgentHubConfig`)

Full page: [AgentHarnessWebTools.md](./AgentHarnessWebTools.md) · Ontology: [AgentHarnessWebTools in Part 1](../ontology/AgentHarnessWebTools.md)

Platform web tools offered to an AgentHarness through its session MCP endpoint, each backed by a root `integrations[]` entry of the project.

| family | provider | configuration |
| --- | --- | --- |
| searchProvider | `serper` (Google results) | `apiKey` (required, secret), `gl`, `hl`, `timeoutMs` (default 10000), `baseUrl` |
| searchProvider | `brave` (Brave Search API) | `apiKey` (required, secret), `gl`, `hl`, `timeoutMs` (default 10000), `baseUrl` |
| scrapProvider | `zyte` (Zyte API) | `apiKey` (required, secret), `timeoutMs` (default 60000), `maxBytes` (default 2000000), `baseUrl` |

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `search` | `String` | no |  |  | The searchProvider integration (`serper` or `brave`) behind the `web_search` tool: one integration name, or an ordered comma-separated fallback chain such |
| `scrape` | `String` | no |  |  | The one scrapProvider integration (`zyte`) behind the `web_fetch_scrape` tool. |

## Constraints

No rule beyond the property types is attributed to this pattern.
