# DecisionPageJudgement (brief)

**Level:** `subsection` · **Family:** [EventStream](../ontology/families.md#eventstream) (domain `Service`)

Full page: [DecisionPageJudgement.md](./DecisionPageJudgement.md) · Ontology: [DecisionPageJudgement in Part 1](../ontology/DecisionPageJudgement.md)

Reranks or filters one bounded page of a read surface with a decision provider, in one provider request per page.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `mode` | `DecisionPageMode` | yes |  | `rerank`, `filter` | Required. `filter` narrows the page to the items the statement in `instructions` holds for (one noul per item); `rerank` orders the page by a score against |
| `providerName` | `String` | yes |  |  | Name of the `projectSettings.decisionProvidersSettings.decisionProviders[]` entry that judges the page. |
| `model` | `String` | no |  |  | The PINNED model version, overriding the provider entry's own; a floating tag is refused (DECISION_MODEL_NOT_PINNED). |
| `instructions` | `Text` | yes |  |  | What is judged about ONE item, in plain language. |
| `criteria` | [`DataMapSimpleItem`](./DataMapSimpleItem.brief.md)[] | no |  |  | [rerank] The ordered score levels, lowest first: each entry's `name` is a level and its `value` describes it, and entry ORDER is the scale. 2 to 10 levels |
| `stateFields` | `String`[] | no |  |  | Required, non-empty. |
| `idField` | `String` | yes |  |  | Required. |
| `confidenceThreshold` | `Double` | no |  |  | [filter] Probability at or above which an item stays. |
| `pageCap` | `Integer` | no |  |  | Most items one judged page carries. |
| `onProviderError` | `DecisionPageFailureMode` | no |  | `failClosed`, `matchNothing`, `keepOrder` | What happens when the page cannot be judged (a provider failure, a malformed answer, a page over the cap or the token budget). filter: `failClosed` (the |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`, `DUPLICATE_ASSET_NAME`, `DECISION_MODEL_NOT_PINNED`, `DECISION_NARROWING_FILTER_FAILS_OPEN`, `DECISION_PAGE_CAP_EXCEEDS_HARD_MAX`, `DECISION_PAGE_CAP_INVALID`, `DECISION_PAGE_CRITERIA_INVALID`, `DECISION_PAGE_FAILURE_MODE_INVALID`, `DECISION_PAGE_FIELD_NOT_FOR_MODE`, `DECISION_PAGE_MISSING_PROVIDER`, `DECISION_PAGE_STATE_FIELD_RESERVED`, `DECISION_PAGE_STATE_PROJECTION_EMPTY`, `DECISION_PROVIDER_NOT_FOUND`, `DECISION_QUESTION_TYPE_UNSUPPORTED`, `DECISION_THRESHOLD_IN_DRIFT_BAND`, `DECISION_THRESHOLD_OUT_OF_RANGE`

Messages and fixes: the full page.
