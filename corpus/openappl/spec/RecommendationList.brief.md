# RecommendationList (brief)

**Level:** `subsection` · **Family:** [ObjectSettings](../ontology/families.md#objectsettings) (domain `DataObject`)

Full page: [RecommendationList.md](./RecommendationList.md) · Ontology: [RecommendationList in Part 1](../ontology/RecommendationList.md)

One recommendation list of an item object (recommendation ADR section 4).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | The list name, unique on the object: it names the serving route (`.../recommendations/<name>`), the `_rec.list` label of every served item, and a fallback |
| `kind` | `RecommendationListKind` | yes |  | `related`, `complementary`, `personalized`, `next`, `trending`, `buyAgain` | What the list is anchored on (RecommendationListKind): `related`, `complementary` and `next` take an anchor item; `personalized` and `buyAgain` take the actor |
| `evidence` | [`RecommendationEvidence`](./RecommendationEvidence.brief.md)[] | no |  |  | The relations that feed the list, each with its source and weight. |
| `scoring` | `RecommendationScoring` | no | `"cosine"` | `count`, `cosine`, `jaccard`, `lift`, `llr` | How co-occurrence pairs are scored (RecommendationScoring). |
| `windowDays` | `Integer` | no |  |  | How far back, in days, interactions count. |
| `decayHalfLifeDays` | `Integer` | no |  |  | Half-life, in days, of popularity and actor-list recency decay. |
| `minSupport` | `Integer` | no | `3` |  | Minimum number of co-occurrences before a pair exists. |
| `maxGroupSize` | `Integer` | no | `50` |  | Groups (baskets, sessions) larger than this are sampled, which bounds the pair blow-up. |
| `storedNeighbors` | `Integer` | no | `50` |  | Top-K neighbors kept per item in the neighbor table. |
| `size` | `Integer` | no | `10` |  | Items returned per request. |
| `filters` | [`RecommendationFilters`](./RecommendationFilters.brief.md) | no |  |  | Deterministic filters re-applied to every candidate at serve time (RecommendationFilters). |
| `listPolicy` | [`RecommendationListPolicy`](./RecommendationListPolicy.brief.md) | no |  |  | Diversity and dedupe rules applied to the filtered, ranked page (RecommendationListPolicy). |
| `rerank` | [`RecommendationRerank`](./RecommendationRerank.brief.md) | no |  |  | Optional bounded, fail-open rerank of the filtered candidate page by a decision provider (RecommendationRerank). |
| `fallback` | `String`[] | no |  |  | Names of other lists of this object, tried in order while this list returns fewer than `size` items. |
| `engine` | `RecommendationEngine` | no | `"sql"` | `sql`, `clickhouse`, `compute`, `graph` | What computes the list's table (RecommendationEngine). |
| `refreshCron` | `String` | no | `"0 */6 * * *"` |  | Cron schedule of the refresh job that recomputes the list's table. |
| `api` | [`RecommendationApi`](./RecommendationApi.brief.md) | no |  |  | Serving-route options (RecommendationApi). |
| `logImpressions` | `Boolean` | no | `true` |  | Record every served item as a `seen` impression with its position and the `listRequestId`, the basis of click-through evaluation. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`, `RECOMMENDATION_DECAY_HALF_LIFE_INVALID`, `RECOMMENDATION_LIST_POLICY_CAP_INCOMPLETE`, `RECOMMENDATION_LIST_POLICY_FIELD_UNKNOWN`, `RECOMMENDATION_NOT_YET_EMITTED`

Messages and fixes: the full page.
