# AgentCallAction (brief)

**Level:** `section` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [AgentCallAction.md](./AgentCallAction.md) · Ontology: [AgentCallAction in Part 1](../ontology/AgentCallAction.md)

**Extends:** [BusinessApiAction](./BusinessApiAction.brief.md)

Invokes an AI Agent from within a Business API workflow.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `agentName` | `String` | yes |  |  | The name of the AI Agent to invoke. |
| `inputData` | [`MScript`](./MScript.brief.md) | no |  |  | An MScript expression that builds the data object to pass to the agent as its request body. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`, `AGENT_CALL_RESPONSE_NOT_JSON`, `AGENT_CALL_SURFACE_NOT_REST`, `UNKNOWN_AGENT_NAME`

Messages and fixes: the full page.

Example, migration and notes: the full page.
