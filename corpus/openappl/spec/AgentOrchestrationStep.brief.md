# AgentOrchestrationStep (brief)

**Level:** `subsection` · **Family:** [AIAgent](../ontology/families.md#aiagent) (domain `Service`)

Full page: [AgentOrchestrationStep.md](./AgentOrchestrationStep.md) · Ontology: [AgentOrchestrationStep in Part 1](../ontology/AgentOrchestrationStep.md)

Defines a single step in an orchestrator agent's workflow.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | Unique step identifier within the orchestration workflow. |
| `agentName` | `String` | yes |  |  | Name of the sub-agent to invoke for this step. |
| `inputMapping` | [`MScript`](./MScript.brief.md) | no |  |  | MScript expression that prepares the input for the sub-agent. |
| `outputMapping` | [`MScript`](./MScript.brief.md) | no |  |  | MScript expression that transforms the sub-agent's output before storing it in stepResults. |
| `condition` | [`MScript`](./MScript.brief.md) | no |  |  | MScript expression evaluated before executing this step. |
| `parallel` | `Boolean` | no | `false` |  | When true, this step can run concurrently with other parallel steps. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`, `INVALID_STEP_AGENT_REF`, `UNKNOWN_AGENT_NAME`, `UNKNOWN_SERVICE_NAME`

Messages and fixes: the full page.
