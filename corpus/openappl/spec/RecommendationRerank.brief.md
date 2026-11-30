# RecommendationRerank (brief)

**Level:** `subsection` · **Family:** [ObjectSettings](../ontology/families.md#objectsettings) (domain `DataObject`)

Full page: [RecommendationRerank.md](./RecommendationRerank.md) · Ontology: [RecommendationRerank in Part 1](../ontology/RecommendationRerank.md)

Optional decision-provider rerank of a recommendation list (recommendation ADR section 7).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `providerName` | `String` | yes |  |  | Name of the `projectSettings.decisionProvidersSettings.decisionProviders[]` entry that reranks. |
| `model` | `String` | yes |  |  | The PINNED model version the rerank runs on (decision-layer rule: a floating tag is refused). |
| `instructions` | `Text` | yes |  |  | What the provider judges per candidate, e.g. how well the item suits the anchor and the user's recent items. |
| `maxCandidates` | `Integer` | no | `50` |  | The most candidates sent in the one batched request. |
| `blend` | `Double` | no | `0.5` |  | final = blend * decision score + (1 - blend) * neighbor score. |

## Constraints

`REQUIRED_FIELD_MISSING`

Messages and fixes: the full page.
