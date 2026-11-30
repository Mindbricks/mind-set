# DecisionAction (brief)

**Level:** `section` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [DecisionAction.md](./DecisionAction.md) · Ontology: [DecisionAction in Part 1](../ontology/DecisionAction.md)

**Extends:** [BusinessApiAction](./BusinessApiAction.brief.md)

Asks a calibrated decision provider typed questions about a piece of state and writes the typed answers into the workflow context.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `providerName` | `String` | yes |  |  | Name of the `projectSettings.decisionProvidersSettings.decisionProviders[]` entry this action asks. |
| `model` | `String` | no |  |  | The PINNED provider model version for this action, overriding the provider entry's own. |
| `state` | [`MScript`](./MScript.brief.md) | yes |  |  | ONE MScript expression producing the state the questions are asked about - an object, an array, or text. |
| `questions` | [`DecisionQuestion`](./DecisionQuestion.brief.md)[] | no |  |  | The question bundle asked about this one state. |
| `checkType` | `ApiCheckType` | no | `"storedCheck"` | `storedCheck`, `liveCheck` | How a failing decision is handled, in ValidationAction's vocabulary. `liveCheck` throws immediately; `storedCheck` writes the answers to the context |
| `confidenceThreshold` | `Double` | no |  |  | Confidence at or above which an answer is acted on directly; below it `onLowConfidence` decides. |
| `onLowConfidence` | `DecisionLowConfidenceAction` | no | `"passThrough"` | `escalate`, `reject`, `passThrough`, `defaultAnswer` | What happens below `confidenceThreshold`. |
| `escalateTo` | `String` | no |  |  | Name of an `aiCallActions[]` or `agentCallActions[]` entry of the same Business API that answers the cases this action was not confident about. |
| `onProviderError` | `DecisionErrorAction` | no | `"failClosed"` | `failOpen`, `failClosed`, `defaultAnswer` | What happens when the provider fails rather than answers. |
| `timeoutMs` | `Integer` | no |  |  | Positive per-request deadline in milliseconds for the decision adapter, including retries and response-body reads. |
| `cache` | [`DecisionCacheSettings`](./DecisionCacheSettings.brief.md) | no |  |  | Decision caching (DecisionCacheSettings): one cache entry per QUESTION, keyed on (provider, pinned model version, question type, instructions, criteria, state |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`, `DUPLICATE_ASSET_NAME`, `DECISION_ACTION_LANGUAGE_UNSUPPORTED`, `DECISION_ACTION_MISSING_PROVIDER`, `DECISION_CACHE_TTL_INVALID`, `DECISION_CHOICE_CRITERIA_MISSING`, `DECISION_CHOICE_NO_ESCAPE_OPTION`, `DECISION_CHOICE_OVER_CEILING`, `DECISION_DEFAULT_ANSWER_MISSING`, `DECISION_DEFAULT_ANSWER_NOT_AN_OPTION`, `DECISION_ESCALATE_TARGET_MISSING`, `DECISION_ESCALATE_TARGET_NOT_FOUND`, `DECISION_ESCALATE_TARGET_OTHER_API`, `DECISION_ESCALATE_TARGET_UNREACHABLE`, `DECISION_LOW_CONFIDENCE_WITHOUT_THRESHOLD`, `DECISION_MODEL_NOT_PINNED`, `DECISION_NARROWING_FILTER_FAILS_OPEN`, `DECISION_NO_QUESTIONS`, `DECISION_NOUL_CRITERIA_IGNORED`, `DECISION_ON_AUTHZ_SURFACE`, `DECISION_PROVIDER_NOT_FOUND`, `DECISION_QUESTION_INSTRUCTIONS_MISSING`, `DECISION_QUESTION_NAME_DUPLICATE`, `DECISION_QUESTION_TYPE_UNSUPPORTED`, `DECISION_SCORE_LEVELS_OUT_OF_RANGE`, `DECISION_STATE_MISSING`, `DECISION_THRESHOLD_IN_DRIFT_BAND`, `DECISION_THRESHOLD_OUT_OF_RANGE`

Messages and fixes: the full page.
