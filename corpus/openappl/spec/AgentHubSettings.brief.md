# AgentHubSettings (brief)

**Level:** `chapter` · **Family:** [AgentHubSettings](../ontology/families.md#agenthubsettings) (domain `AgentHubConfig`)

Full page: [AgentHubSettings.md](./AgentHubSettings.md) · Ontology: [AgentHubSettings in Part 1](../ontology/AgentHubSettings.md)

Hub settings chapter containing the basic configuration and tool source definitions for the Agent Hub service.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `hubBasics` | [`AgentHubBasics`](./AgentHubBasics.brief.md) | yes |  |  | Core hub settings: dynamic agent creation controls and tool discovery configuration. |
| `toolSources` | [`AgentHubToolSource`](./AgentHubToolSource.brief.md)[] | no |  |  | The services the hub discovers tools from — each source maps a project service whose Business APIs become available as agent tools; use serviceName '*' |

## Constraints

`REQUIRED_FIELD_MISSING`, `DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
