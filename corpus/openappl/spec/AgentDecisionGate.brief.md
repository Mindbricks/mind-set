# AgentDecisionGate (brief)

**Level:** `subsection` · **Family:** [AIAgent](../ontology/families.md#aiagent) (domain `Service`)

Full page: [AgentDecisionGate.md](./AgentDecisionGate.md) · Ontology: [AgentDecisionGate in Part 1](../ontology/AgentDecisionGate.md)

A calibrated decision gate over an agent's tool calls.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `providerName` | `String` | yes |  |  | Name of the `projectSettings.decisionProvidersSettings.decisionProviders[]` entry that judges this agent's tool calls. |
| `model` | `String` | no |  |  | Optional PINNED model version for the gate's decisions, overriding the provider entry's. |
| `questions` | [`DecisionQuestion`](./DecisionQuestion.brief.md)[] | no |  |  | The questions asked about each tool call. |
| `confidenceThreshold` | `Double` | no |  |  | Confidence at or above which the gate's verdict is acted on. |
| `onGateFail` | `AgentDecisionGateAction` | no | `"deny"` | `deny`, `requireApproval`, `warn` | What happens when the gate judges the call unsafe (AgentDecisionGateAction). |
| `onProviderError` | `AgentDecisionGateAction` | no | `"deny"` | `deny`, `requireApproval`, `warn` | What happens when the decision provider fails instead of answering. |
| `appliesToTools` | `String` | no |  |  | Comma-separated tool names the gate judges. |
| `exemptTools` | `String` | no |  |  | Comma-separated tool names the gate never judges, applied after `appliesToTools`. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`, `DUPLICATE_ASSET_NAME`, `AGENT_DECISION_GATE_ENFORCES_NOTHING`, `AGENT_DECISION_GATE_LANGUAGE_UNSUPPORTED`, `AGENT_DECISION_GATE_MISSING_PROVIDER`, `AGENT_DECISION_GATE_NO_QUESTIONS`, `AGENT_DECISION_GATE_QUESTION_NOT_NOUL`, `AGENT_DECISION_GATE_SCOPE_CONTRADICTION`, `DECISION_CHOICE_OVER_CEILING`, `DECISION_MODEL_NOT_PINNED`, `DECISION_PROVIDER_NOT_FOUND`, `DECISION_QUESTION_INSTRUCTIONS_MISSING`, `DECISION_QUESTION_NAME_DUPLICATE`, `DECISION_QUESTION_TYPE_UNSUPPORTED`, `DECISION_THRESHOLD_IN_DRIFT_BAND`, `DECISION_THRESHOLD_OUT_OF_RANGE`

Messages and fixes: the full page.
