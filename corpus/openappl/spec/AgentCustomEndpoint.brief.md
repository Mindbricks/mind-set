# AgentCustomEndpoint (brief)

**Level:** `section` · **Family:** [AIAgent](../ontology/families.md#aiagent) (domain `Service`)

Full page: [AgentCustomEndpoint.md](./AgentCustomEndpoint.md) · Ontology: [AgentCustomEndpoint in Part 1](../ontology/AgentCustomEndpoint.md)

Custom provider endpoint configuration.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `baseUrl` | `String` | no |  |  | Base URL of the custom API (e.g., 'https://my-model.example.com/v1' or 'http://localhost:11434/v1'). |
| `apiKeyEnvVar` | `String` | no |  |  | Name of the environment variable containing the API key for the custom endpoint (e.g., 'CUSTOM_AI_API_KEY'). |
| `apiFormat` | `AgentApiFormat` | no |  | `openai`, `anthropic`, `raw` | API format to use: 'openai' for OpenAI-compatible chat completions, 'anthropic' for Anthropic Messages format, 'raw' for full control over request/response |

## Constraints

`INVALID_ENUM_VALUE`

Messages and fixes: the full page.
