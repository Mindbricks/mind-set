# AgentContextSource (brief)

**Level:** `subsection` · **Family:** [AIAgent](../ontology/families.md#aiagent) (domain `Service`)

Full page: [AgentContextSource.md](./AgentContextSource.md) · Ontology: [AgentContextSource in Part 1](../ontology/AgentContextSource.md)

Defines a dynamic data source that fetches context at runtime.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | Variable name used to reference this source's data in MScript templates. |
| `sourceType` | `AgentContextSourceType` | yes |  | `dataObject`, `libraryFunction`, `apiCall` | How data is fetched: 'dataObject' queries a DataObject, 'libraryFunction' calls a library function, 'apiCall' invokes a BusinessApi or external endpoint. |
| `config` | [`MScript`](./MScript.brief.md) | no |  |  | Source-specific configuration as an MScript expression evaluated per fetch (access to 'this.request' / 'this.session'). |
| `cacheTtlSeconds` | `Integer` | no |  |  | Cache the fetched value for this many seconds (per runtime instance). 0 or null = no caching: contextSources re-fetch every run; systemPromptSources re-fetch |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`, `VALUE_OUT_OF_RANGE`, `AGENT_CONTEXT_SOURCE_CONFIG_MISSING`

Messages and fixes: the full page.
