# RecommendationRerank

**Level:** `subsection` · **Family:** [ObjectSettings](../ontology/families.md#objectsettings) (domain `DataObject`)

**Ontology:** [RecommendationRerank in Part 1](../ontology/RecommendationRerank.md)

Optional decision-provider rerank of a recommendation list (recommendation ADR section 7). It binds the shared judged-page contract (DecisionPageJudgement, mode rerank): one bounded request judges the first `maxCandidates` filtered candidates against the ordered `criteria`, reading only the item fields named in `stateFields`, and the judged level is blended with the neighbor score. It always fails open: a provider error, a malformed answer or a timeout serves the list in its unreranked order. It only ranks: it never generates candidates and never filters. Emitted by slice R5 on nodejs; other languages warn RECOMMENDATION_NOT_YET_EMITTED and serve the unreranked list.

## Properties

| Name | Type | Required | Default | Allowed values | Details | Description |
| --- | --- | --- | --- | --- | --- | --- |
| `providerName` | `String` | yes |  |  |  | Name of the `projectSettings.decisionProvidersSettings.decisionProviders[]` entry that reranks. Required; a dangling name fails validation (DECISION_PROVIDER_NOT_FOUND), and the provider must advertise score questions (DECISION_QUESTION_TYPE_UNSUPPORTED). |
| `model` | `String` | yes |  |  |  | The PINNED model version the rerank runs on (decision-layer rule: a floating tag is refused). |
| `instructions` | `Text` | yes |  |  |  | Required. What the provider judges per candidate, e.g. how well the item suits the anchor and the user's recent items. The framework addresses each item by its id around this text, so never refer to an item by its position. |
| `maxCandidates` | `Integer` | no | `50` |  |  | The most candidates sent in the one batched request: the first `maxCandidates` candidates that pass the filters and the list policy, in neighbor order; the rest follow unreranked. 1 to 256, the judged-page hard maximum (DECISION_PAGE_CAP_INVALID, DECISION_PAGE_CAP_EXCEEDS_HARD_MAX), and the page must fit one request of the provider (DECISION_PAGE_CAP_OVER_TOKEN_BUDGET). Default 50. |
| `blend` | `Double` | no | `0.5` |  |  | final = blend * decision score + (1 - blend) * neighbor score, both normalized to [0, 1] over the judged page: the judged level by its position in `criteria` (the lowest level 0, the highest 1), the neighbor score min-max. Ties keep the higher neighbor score, then the unreranked order. An item the provider left undecided keeps its neighbor score alone. Between 0 and 1 (RECOMMENDATION_RERANK_INVALID). Default 0.5. |
| `criteria` | [`DataMapSimpleItem`](./DataMapSimpleItem.md)[] | no |  |  |  | Required. The ordered score levels, lowest first, in the DecisionPageJudgement shape: each entry's `name` is a level and its `value` describes it, and entry ORDER is the scale. 2 to 10 levels (DECISION_PAGE_CRITERIA_INVALID). |
| `stateFields` | `String`[] | no |  |  |  | Required, non-empty. The explicit per-item state projection: the item object's properties that reach the provider, and nothing else (DECISION_PAGE_STATE_PROJECTION_EMPTY, DECISION_PAGE_STATE_FIELD_UNKNOWN). The name `id` is reserved for the item address (DECISION_PAGE_STATE_FIELD_RESERVED). |
| `onProviderError` | `DecisionPageFailureMode` | no | `"keepOrder"` | `failClosed`, `matchNothing`, `keepOrder` |  | A rerank always fails open: null or `keepOrder` serves the unreranked order when the page cannot be judged. `failClosed` and `matchNothing` are refused (DECISION_PAGE_FAILURE_MODE_INVALID): a ranking aid never takes a list down. Default keepOrder. |
| `timeoutMs` | `Integer` | no | `1200` |  |  | The strict per-request rerank budget in milliseconds. A judgement that has not answered in time is abandoned and the list is served in its unreranked order. The budget covers the whole request: the first reranked list opens it, a reranked fallback list judges only within what is left and is served in neighbor order once it is spent. A positive integer (RECOMMENDATION_RERANK_INVALID). Default 1200. |
| `cacheTtlSeconds` | `Integer` | no | `60` |  |  | Seconds a judgement of a non-personalized list (an anchor list per anchor item, a global list per list) is reused, per tenant, so repeated page views do not repeat the provider call. Only the judged levels are cached, never items: every request still hydrates, gates and filters its own candidates. Personalized and buyAgain lists are never cached. 0 disables the cache. A non-negative integer (RECOMMENDATION_RERANK_INVALID). Default 60. |

## Constraints

Property rules:

- `providerName`, `model`, `instructions` must be present. (`REQUIRED_FIELD_MISSING`)
- `onProviderError` must be one of the allowed values (compared case-insensitively). (`INVALID_ENUM_VALUE`)
- The items of `criteria` must have distinct names (`name`, compared case-insensitively). (`DUPLICATE_ASSET_NAME`)
