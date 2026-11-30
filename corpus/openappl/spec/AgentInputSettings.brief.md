# AgentInputSettings (brief)

**Level:** `section` · **Family:** [AIAgent](../ontology/families.md#aiagent) (domain `Service`)

Full page: [AgentInputSettings.md](./AgentInputSettings.md) · Ontology: [AgentInputSettings in Part 1](../ontology/AgentInputSettings.md)

Defines how incoming request data is transformed into the agent's prompt or input.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `promptTemplate` | [`MScript`](./MScript.brief.md) | no |  |  | MScript expression that builds the user message from request data. |
| `acceptsUpload` | `Boolean` | no | `false` |  | When true, the agent's endpoint accepts multipart/form-data with file uploads. |
| `maxFiles` | `Integer` | no |  |  | Maximum number of files accepted per request. |
| `contextSources` | [`AgentContextSource`](./AgentContextSource.brief.md)[] | no |  |  | Dynamic data sources fetched at runtime to enrich the user prompt. |

## Constraints

`VALUE_OUT_OF_RANGE`, `DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
