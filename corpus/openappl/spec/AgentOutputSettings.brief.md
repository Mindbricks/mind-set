# AgentOutputSettings (brief)

**Level:** `section` · **Family:** [AIAgent](../ontology/families.md#aiagent) (domain `Service`)

Full page: [AgentOutputSettings.md](./AgentOutputSettings.md) · Ontology: [AgentOutputSettings in Part 1](../ontology/AgentOutputSettings.md)

Controls how the AI model's response is transformed before returning to the client.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `responseProperty` | `String` | no |  |  | When the model returns JSON, extract this property as the response value. |
| `postProcess` | [`MScript`](./MScript.brief.md) | no |  |  | MScript expression to transform the model's output before sending to the client. |
| `requiresApproval` | `Boolean` | no | `false` |  | Draft-then-approve execution mode: when true, the agent's FINAL output is held as a DRAFT — instead of returning (and post-processing) the answer, the run |

## Constraints

No rule beyond the property types is attributed to this pattern.
