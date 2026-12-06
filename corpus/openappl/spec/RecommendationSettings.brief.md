# RecommendationSettings (brief)

**Level:** `section` · **Family:** [ObjectSettings](../ontology/families.md#objectsettings) (domain `DataObject`)

Full page: [RecommendationSettings.md](./RecommendationSettings.md) · Ontology: [RecommendationSettings in Part 1](../ontology/RecommendationSettings.md)

Recommendation lists of a data object as the ITEM being recommended (docs/ADR-recommendation-engine.md section 4).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `enabled` | `Boolean` | yes |  |  | Turns recommendations on for this object. |
| `sources` | [`InteractionSource`](./InteractionSource.brief.md)[] | no |  |  | Interaction sources DECLARED for this object's lists (`from: declared`), for a hand-modelled data model: the event object and a property path per role. |
| `lists` | [`RecommendationList`](./RecommendationList.brief.md)[] | no |  |  | The recommendation lists of this object. |
| `evaluationCron` | `String` | no |  |  | Cron schedule of the offline evaluation of this object's lists (Recall@K and NDCG@K over a holdout of the last days of interactions, per list and scoring |

## Constraints

`REQUIRED_FIELD_MISSING`, `DUPLICATE_ASSET_NAME`, `RECOMMENDATION_ACTOR_HISTORY_INDEX_MISSING`, `RECOMMENDATION_ACTOR_SOURCE_REQUIRED`, `RECOMMENDATION_ANCHOR_PARAM_REQUIRED`, `RECOMMENDATION_AVAILABLE`, `RECOMMENDATION_CART_SOURCE_NO_CHECKOUT_TIME`, `RECOMMENDATION_ENGINE_DB_NOT_IMPLEMENTED`, `RECOMMENDATION_EVALUATION_NOT_EMITTED`, `RECOMMENDATION_EVIDENCE_SIGNAL_MISMATCH`, `RECOMMENDATION_EXCLUDE_SOURCE_UNKNOWN`, `RECOMMENDATION_EXPOSE_PUBLIC_IGNORED`, `RECOMMENDATION_FALLBACK_CYCLE`, `RECOMMENDATION_FALLBACK_UNKNOWN`, `RECOMMENDATION_GATE_NOT_INHERITED`, `RECOMMENDATION_KIND_EVIDENCE_MISMATCH`, `RECOMMENDATION_LANE_NOT_IMPLEMENTED`, `RECOMMENDATION_NO_READ_GATE`, `RECOMMENDATION_NO_SOURCE`, `RECOMMENDATION_ON_AUTHZ_SURFACE`, `RECOMMENDATION_ONE_MAPPING_AWAY`, `RECOMMENDATION_REFRESH_CRON_CONFLICT`, `RECOMMENDATION_SOURCE_MISSING_ROLE`, `RECOMMENDATION_SOURCE_PATH_UNRESOLVED`, `RECOMMENDATION_SOURCE_UNKNOWN`, `RECOMMENDATION_VISITS_SOURCE_UNAVAILABLE`

Messages and fixes: the full page.
