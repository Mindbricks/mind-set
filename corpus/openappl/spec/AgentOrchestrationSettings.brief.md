# AgentOrchestrationSettings (brief)

**Level:** `section` · **Family:** [AIAgent](../ontology/families.md#aiagent) (domain `Service`)

Full page: [AgentOrchestrationSettings.md](./AgentOrchestrationSettings.md) · Ontology: [AgentOrchestrationSettings in Part 1](../ontology/AgentOrchestrationSettings.md)

Multi-agent orchestration configuration for orchestrator-mode agents.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `strategy` | `AgentOrchestrationStrategy` | yes |  | `sequential`, `parallel`, `adaptive` | How steps are executed: 'sequential' runs steps in declaration order (consecutive steps marked parallel form a concurrent group), 'parallel' runs every step |
| `maxIterations` | `Integer` | no | `10` |  | Safety limit for the orchestrator: in 'adaptive' mode the maximum provider turns of the planner loop; in sequential/parallel mode the maximum total step |
| `completionCondition` | [`MScript`](./MScript.brief.md) | no |  |  | MScript expression evaluated after each completed step (adaptive: after each tool turn). |
| `orchestrationSteps` | [`AgentOrchestrationStep`](./AgentOrchestrationStep.brief.md)[] | no |  |  | The sequence of steps the orchestrator executes. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `VALUE_OUT_OF_RANGE`, `DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
