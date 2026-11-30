# PropertyDecisionSource (brief)

**Level:** `section` · **Family:** [DataProperty](../ontology/families.md#dataproperty) (domain `DataObject`)

Full page: [PropertyDecisionSource.md](./PropertyDecisionSource.md) · Ontology: [PropertyDecisionSource in Part 1](../ontology/PropertyDecisionSource.md)

Write-time classification of one DataProperty by a decision provider.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `providerName` | `String` | yes |  |  | Name of the `projectSettings.decisionProvidersSettings.decisionProviders[]` entry that decides this property. |
| `model` | `String` | no |  |  | The PINNED model version this property's decisions must come from, overriding the provider entry's own pin. |
| `state` | [`MScript`](./MScript.brief.md) | yes |  |  | ONE MScript expression producing the state the question is asked about, evaluated against the ROW: `this.<column>` reads the written row's column values (on |
| `question` | [`DecisionQuestion`](./DecisionQuestion.brief.md) | yes |  |  | The ONE typed question whose answer becomes this property's value (a DecisionQuestion; `defaultAnswer` is not used here). noul -> a Boolean column (the |
| `confidenceThreshold` | `Double` | no |  |  | Confidence at or above which an answer is stored as the value. |
| `recomputeOn` | [`PropRefer`](./PropRefer.brief.md)[] | no |  |  | The properties whose write re-triggers the decision on an update. |
| `timeoutMs` | `Integer` | no |  |  | Per-request timeout for the write-time decision. |
| `backfillBatchSize` | `Integer` | no | `256` |  | The most rows asked about in ONE backfill request. |
| `backfillRequestsPerMinute` | `Integer` | no | `30` |  | Pacing of the backfill: at most this many provider requests per minute, one at a time. |
| `backfillIntervalSeconds` | `Integer` | no | `300` |  | How often the in-process backfill sweep runs, in seconds. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`, `VALUE_OUT_OF_RANGE`, `INVALID_PROP_REFER_FORMAT`, `DECISION_CHOICE_CRITERIA_MISSING`, `DECISION_CHOICE_NO_ESCAPE_OPTION`, `DECISION_CHOICE_OVER_CEILING`, `DECISION_MODEL_NOT_PINNED`, `DECISION_ON_AUTHZ_SURFACE`, `DECISION_PROVIDER_NOT_FOUND`, `DECISION_QUESTION_INSTRUCTIONS_MISSING`, `DECISION_QUESTION_TYPE_UNSUPPORTED`, `DECISION_SCORE_LEVELS_OUT_OF_RANGE`, `DECISION_SOURCE_COMPANION_COLUMN_TAKEN`, `DECISION_SOURCE_ENUM_OPTIONS_MISMATCH`, `DECISION_SOURCE_LANGUAGE_UNSUPPORTED`, `DECISION_SOURCE_MISSING_PROVIDER`, `DECISION_SOURCE_NEVER_RECOMPUTED`, `DECISION_SOURCE_ON_SYSTEM_OBJECT`, `DECISION_SOURCE_PROPERTY_CONFLICT`, `DECISION_SOURCE_QUESTION_FIELD_IGNORED`, `DECISION_SOURCE_QUESTION_MISSING`, `DECISION_SOURCE_RECOMPUTE_SELF`, `DECISION_SOURCE_RECOMPUTE_UNKNOWN_PROPERTY`, `DECISION_SOURCE_TYPE_MISMATCH`, `DECISION_STATE_MISSING`, `DECISION_THRESHOLD_IN_DRIFT_BAND`, `DECISION_THRESHOLD_OUT_OF_RANGE`

Messages and fixes: the full page.
