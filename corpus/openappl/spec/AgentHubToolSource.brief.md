# AgentHubToolSource (brief)

**Level:** `section` · **Family:** [AgentHubSettings](../ontology/families.md#agenthubsettings) (domain `AgentHubConfig`)

Full page: [AgentHubToolSource.md](./AgentHubToolSource.md) · Ontology: [AgentHubToolSource in Part 1](../ontology/AgentHubToolSource.md)

Defines a service from which the Agent Hub discovers tools.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `serviceName` | `String` | yes |  |  | The service to discover tools from. |
| `includeApis` | `String` | no |  |  | Comma-separated list of API names to include as tools. |
| `excludeApis` | `String` | no |  |  | Comma-separated list of API names to exclude from tools. |

## Constraints

`REQUIRED_FIELD_MISSING`

Messages and fixes: the full page.
