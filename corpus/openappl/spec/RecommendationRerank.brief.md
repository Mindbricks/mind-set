# RecommendationRerank (brief)

**Level:** `subsection` · **Family:** [ObjectSettings](../ontology/families.md#objectsettings) (domain `DataObject`)

Full page: [RecommendationRerank.md](./RecommendationRerank.md) · Ontology: [RecommendationRerank in Part 1](../ontology/RecommendationRerank.md)

Optional decision-provider rerank of a recommendation list (recommendation ADR section 7).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `providerName` | `String` | yes |  |  | Name of the `projectSettings.decisionProvidersSettings.decisionProviders[]` entry that reranks. |
| `model` | `String` | yes |  |  | The PINNED model version the rerank runs on (decision-layer rule: a floating tag is refused). |
| `instructions` | `Text` | yes |  |  | Required. |
| `maxCandidates` | `Integer` | no | `50` |  | The most candidates sent in the one batched request: the first `maxCandidates` candidates that pass the filters and the list policy, in neighbor order; the rest |
| `blend` | `Double` | no | `0.5` |  | final = blend * decision score + (1 - blend) * neighbor score, both normalized to [0, 1] over the judged page: the judged level by its position in `criteria` |
| `criteria` | [`DataMapSimpleItem`](./DataMapSimpleItem.brief.md)[] | no |  |  | Required. |
| `stateFields` | `String`[] | no |  |  | Required, non-empty. |
| `onProviderError` | `DecisionPageFailureMode` | no | `"keepOrder"` | `failClosed`, `matchNothing`, `keepOrder` | A rerank always fails open: null or `keepOrder` serves the unreranked order when the page cannot be judged. `failClosed` and `matchNothing` are refused |
| `timeoutMs` | `Integer` | no | `1200` |  | The strict per-request rerank budget in milliseconds. |
| `cacheTtlSeconds` | `Integer` | no | `60` |  | Seconds a judgement of a non-personalized list (an anchor list per anchor item, a global list per list) is reused, per tenant, so repeated page views do not |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
