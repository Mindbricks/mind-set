# AgentCustomTool (brief)

**Level:** `subsection` · **Family:** [AIAgent](../ontology/families.md#aiagent) (domain `Service`)

Full page: [AgentCustomTool.md](./AgentCustomTool.md) · Ontology: [AgentCustomTool in Part 1](../ontology/AgentCustomTool.md)

Defines a custom tool that the agent can invoke during its execution loop.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | Tool name as exposed to the AI model. |
| `description` | `String` | yes |  |  | Human-readable description of what the tool does. |
| `parameters` | `Text` | no |  |  | JSON Schema defining the tool's input parameters. |
| `handler` | [`MScript`](./MScript.brief.md) | yes |  |  | Name of the service library function that implements the tool — e.g. 'searchProducts' (a `library.functions[].moduleName`). |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`, `INVALID_TOOL_PARAMETERS_JSON`, `INVALID_TOOL_PARAMETERS_SCHEMA`, `UNKNOWN_TOOL_HANDLER`

Messages and fixes: the full page.
