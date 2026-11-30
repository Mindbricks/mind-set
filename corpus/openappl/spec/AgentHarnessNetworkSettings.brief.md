# AgentHarnessNetworkSettings (brief)

**Level:** `section` · **Family:** [AgentHarness](../ontology/families.md#agentharness) (domain `AgentHubConfig`)

Full page: [AgentHarnessNetworkSettings.md](./AgentHarnessNetworkSettings.md) · Ontology: [AgentHarnessNetworkSettings in Part 1](../ontology/AgentHarnessNetworkSettings.md)

Outbound network policy of an AgentHarness's sandboxed process (maintainer ruling Q3).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `egress` | `AgentHarnessEgress` | no | `"open"` | `open`, `allowlist` | `open` (the default) lets the process reach any host; `allowlist` limits it to allowedHosts. |
| `allowedHosts` | `String`[] | no |  |  | Hosts the process may reach when egress is `allowlist` (at most 100). |

## Constraints

`INVALID_ENUM_VALUE`

Messages and fixes: the full page.
