# RecommendationSettings

**Level:** `section` · **Family:** [ObjectSettings](../ontology/families.md#objectsettings) (domain `DataObject`)

**Ontology:** [RecommendationSettings in Part 1](../ontology/RecommendationSettings.md)

**Activation:** the pattern is switched on by `enabled`.

Recommendation lists of a data object as the ITEM being recommended (docs/ADR-recommendation-engine.md section 4). The pipeline per list: candidate generation from precomputed neighbor / popularity tables, deterministic filtering, scoring and ranking, list policy, serving with a `listRequestId`, impression logging. The lists live on the item's own service and inherit the item's read gate, tenant scope and visibility. No authorization or filtering decision may come from a recommendation score or a decision provider (ADR hard rule 1).

## Properties

| Name | Type | Required | Default | Allowed values | Details | Description |
| --- | --- | --- | --- | --- | --- | --- |
| `enabled` | `Boolean` | yes |  |  |  | Turns recommendations on for this object. False (the default) leaves the block inert: no neighbor or popularity table, no refresh cron, no serving api, and the object is generated exactly as without the block. The other fields are only checked while this is true. |
| `sources` | [`InteractionSource`](./InteractionSource.md)[] | no |  |  |  | Interaction sources DECLARED for this object's lists (`from: declared`), for a hand-modelled data model: the event object and a property path per role. Sources a pattern publishes (a catalog-bound shopping cart, visit tracking, ...) are discovered automatically and are never stored here, so they cannot go stale against the pattern. |
| `lists` | [`RecommendationList`](./RecommendationList.md)[] | no |  |  |  | The recommendation lists of this object. Each list is served under the object's own routes and carries the relation and the signal that produced each item, so the UI wording stays true. |
| `evaluationCron` | `String` | no |  |  |  | Cron schedule of the offline evaluation of this object's lists (Recall@K and NDCG@K over a holdout of the last days of interactions, per list and scoring option, plus CTR and conversion from the impressions; recommendation ADR section 10). Null (the default) schedules nothing: an administrator runs it on demand through the generated `POST /<items>/recommendation-evaluations/run` endpoint, or code calls the generated `evaluateRecommendationList`. Results are kept in the lazy `sys_<item>RecEvaluation` table (90 days, newest 100 runs per list and tenant) and read through the admin-only `GET /<items>/recommendation-evaluations`. Nodejs and Rust only for now. |

## Constraints

Property rules:

- `enabled` must be present. Enforced only while `enabled` is on. (`REQUIRED_FIELD_MISSING`)
- The items of `sources` must have distinct names (`name`, compared case-insensitively). (`DUPLICATE_ASSET_NAME`)
- The items of `lists` must have distinct names (`name`, compared case-insensitively). (`DUPLICATE_ASSET_NAME`)

Pattern rules:

| Code | Severity | Rule |
| --- | --- | --- |
| `RECOMMENDATION_ACTOR_HISTORY_INDEX_MISSING` | warning | Recommendation list "…": source "…" has no discoverable full-domain actor/time index (…) on "…". |
| `RECOMMENDATION_ACTOR_SOURCE_REQUIRED` | error | Recommendation list "…": kind … needs an interaction source for … that maps actorProperty and timeProperty. |
| `RECOMMENDATION_ANCHOR_PARAM_REQUIRED` | error | Recommendation list "…": kind next is anchored to an item. |
| `RECOMMENDATION_AVAILABLE` | warning | Existing interaction sources on "…" support …. |
| `RECOMMENDATION_CART_SOURCE_NO_CHECKOUT_TIME` | error | Recommendation list "…": … the shopping-cart source "…", whose time is ….…, but …, so the recommendation layer of this … service cannot be generated. |
| `RECOMMENDATION_ENGINE_DB_NOT_IMPLEMENTED` | warning | recommendationSettings on "…": the engine: sql refresh is generated for … services; this service uses …, so no refresh runs and every list is served empty (its fallbacks included) until a later slice adds the … engine. |
| `RECOMMENDATION_EVALUATION_NOT_EMITTED` | warning | recommendationSettings on "…": evaluationCron "…" schedules nothing, because …. |
| `RECOMMENDATION_EVIDENCE_SIGNAL_MISMATCH` | error | Recommendation list "…": source "…" records "…" and cannot feed … - views are alternatives, purchases are complements, and the two never melt into one score (ADR section 3). |
| `RECOMMENDATION_EXCLUDE_SOURCE_UNKNOWN` | error | Recommendation list "…": excludeConsumedBy "…" names no source (or signal) of "…" that records an actor, so nothing could be excluded. |
| `RECOMMENDATION_EXPOSE_PUBLIC_IGNORED` | warning | Recommendation list "…": api.exposePublic is true, but … requires a login, and a recommendation list never widens its item's read gate. |
| `RECOMMENDATION_FALLBACK_CYCLE` | error | Recommendation list "…": the fallback chain … returns to itself. |
| `RECOMMENDATION_FALLBACK_UNKNOWN` | error | Recommendation list "…": fallback … is not a list of "…". |
| `RECOMMENDATION_GATE_NOT_INHERITED` | warning | Recommendation list "…": the read gate of … uses …, which the recommendation route cannot evaluate per candidate, … (fail closed, 403 RECOMMENDATION_GATE_NOT_INHERITED).… api.exposePublic does not change this: a list … |
| `RECOMMENDATION_KIND_EVIDENCE_MISMATCH` | error | Recommendation list "…": kind … requires evidence using only …. |
| `RECOMMENDATION_LANE_NOT_IMPLEMENTED` | warning | recommendationSettings on "…": the recommendation engine (refresh, tables, serving routes) is generated by … so far; this service generates …, which emits none of it yet. |
| `RECOMMENDATION_NO_READ_GATE` | warning | Recommendation list "…": "…" has no get api on this service, so there is no read gate to inherit and the list refuses every caller without an absolute role. |
| `RECOMMENDATION_NO_SOURCE` | warning | Recommendation list "…": nothing records interactions with "…" yet, so … has no data and the list is served empty (its fallbacks still apply). |
| `RECOMMENDATION_ON_AUTHZ_SURFACE` | error | Recommendation list "…": filters.… consults a decision provider. |
| `RECOMMENDATION_ONE_MAPPING_AWAY` | warning | Some recommendation options for "…" need one more mapping. |
| `RECOMMENDATION_REFRESH_CRON_CONFLICT` | warning | Recommendation list "…": its … rows are shared with list "…" (relation key …), and one shared key is refreshed on one schedule: the first list's refreshCron "…". |
| `RECOMMENDATION_SOURCE_MISSING_ROLE` | error | Interaction source "…" on "…": "…" is tenant-level but … (and every object its paths reach) carries no tenant, so its interactions would be pooled across tenants. |
| `RECOMMENDATION_SOURCE_PATH_UNRESOLVED` | error | Interaction source "…" on "…": eventObject … is not a data object of this service. |
| `RECOMMENDATION_SOURCE_UNKNOWN` | error | Recommendation list "…": evidence source "…" is neither a declared source of "…" nor a pattern source feeding it (…). |
| `RECOMMENDATION_VISITS_SOURCE_UNAVAILABLE` | error | Visit source "…" requires visitTracking.enabled and history on "…", a visit API recording signal "…", and the same item object. |
