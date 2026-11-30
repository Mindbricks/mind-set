# AgentIntegrationToolConfig (brief)

**Level:** `subsection` · **Family:** [AIAgent](../ontology/families.md#aiagent) (domain `Service`)

Full page: [AgentIntegrationToolConfig.md](./AgentIntegrationToolConfig.md) · Ontology: [AgentIntegrationToolConfig in Part 1](../ontology/AgentIntegrationToolConfig.md)

Configures an integration provider as a tool source for the agent.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `integrationName` | `String` | yes |  |  | The provider key of the integration (e.g., 'stripe', 'amazonS3'). |
| `methods` | `String` | yes |  |  | Comma-separated list of method names to expose as individual tools, or '*' to register a single dispatcher tool with a documentation lookup helper. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`, `INTEGRATION_METHOD_NOT_FOUND`, `INTEGRATION_PROVIDER_NOT_IN_PROJECT`

Messages and fixes: the full page.
