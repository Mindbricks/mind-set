# FuzzyDomainFilter (brief)

**Level:** `subsection` · **Family:** [BusinessApiQuery](../ontology/families.md#businessapiquery) (domain `BusinessApi`)

Full page: [FuzzyDomainFilter.md](./FuzzyDomainFilter.md) · Ontology: [FuzzyDomainFilter in Part 1](../ontology/FuzzyDomainFilter.md)

Narrows a list API by a judgement no column holds, by classifying the DISTINCT VALUES of one column with a decision provider, never the rows (ADR binding point A).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | A code-safe name for the filter, unique within the Business API. |
| `condition` | [`MScript`](./MScript.brief.md) | no |  |  | Optional MScript gating whether the filter applies to this request (like ExtendedClause.condition). |
| `targetProperty` | `String` | yes |  |  | The property whose distinct values are classified: a scalar property of the API's data object (in `whereClause.fuzzyDomainFilters`) or of the joined data object |
| `criterion` | `Text` | yes |  |  | The statement judged about ONE value, as a noul: the probability it holds of that value. |
| `providerName` | `String` | yes |  |  | Name of the `projectSettings.decisionProvidersSettings.decisionProviders[]` entry that classifies the values. |
| `model` | `String` | no |  |  | The PINNED model version, overriding the provider entry's own; a floating tag is refused (DECISION_MODEL_NOT_PINNED). |
| `confidenceThreshold` | `Double` | no | `0.8` |  | Probability at or above which a value qualifies. |
| `maxDomainSize` | `Integer` | no | `1000` |  | Ceiling on the distinct values this filter classifies. |
| `onProviderError` | `FuzzyDomainFailureMode` | no | `"failClosed"` | `failClosed`, `matchNothing` | What happens when the provider cannot answer. `failClosed` (default): the request fails with FUZZY_DOMAIN_PROVIDER_FAILED. `matchNothing`: the filter resolves |
| `cache` | [`DecisionCacheSettings`](./DecisionCacheSettings.brief.md) | no |  |  | The decision cache settings (DecisionCacheSettings). |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`, `DECISION_CACHE_TTL_INVALID`, `DECISION_MODEL_NOT_PINNED`, `DECISION_NARROWING_FILTER_FAILS_OPEN`, `DECISION_ON_AUTHZ_SURFACE`, `DECISION_PROVIDER_NOT_FOUND`, `DECISION_QUESTION_TYPE_UNSUPPORTED`, `DECISION_THRESHOLD_IN_DRIFT_BAND`, `DECISION_THRESHOLD_OUT_OF_RANGE`, `FUZZY_DOMAIN_CACHE_REQUIRED`, `FUZZY_DOMAIN_CACHE_TTL_REDERIVES`, `FUZZY_DOMAIN_CARDINALITY_EXCEEDED`, `FUZZY_DOMAIN_DATAVIEW_UNSUPPORTED`, `FUZZY_DOMAIN_FILTER_NAME_DUPLICATE`, `FUZZY_DOMAIN_LANGUAGE_UNSUPPORTED`, `FUZZY_DOMAIN_MAX_DOMAIN_INVALID`, `FUZZY_DOMAIN_MISSING_PROVIDER`, `FUZZY_DOMAIN_NOT_ON_LIST`, `FUZZY_DOMAIN_TARGET_NOT_FOUND`, `FUZZY_DOMAIN_TARGET_UNSUPPORTED`

Messages and fixes: the full page.
