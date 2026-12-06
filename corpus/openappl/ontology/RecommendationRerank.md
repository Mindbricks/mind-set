# RecommendationRerank

**Level:** `subsection` · **Family:** [ObjectSettings](./families.md#objectsettings) (domain `DataObject`)

**Specification:** [RecommendationRerank in Part 2](../spec/RecommendationRerank.md)

Optional decision-provider rerank of a recommendation list (recommendation ADR section 7). It binds the shared judged-page contract (DecisionPageJudgement, mode rerank): one bounded request judges the first `maxCandidates` filtered candidates against the ordered `criteria`, reading only the item fields named in `stateFields`, and the judged level is blended with the neighbor score. It always fails open: a provider error, a malformed answer or a timeout serves the list in its unreranked order. It only ranks: it never generates candidates and never filters. Emitted by slice R5 on nodejs; other languages warn RECOMMENDATION_NOT_YET_EMITTED and serve the unreranked list.

## Contained in

- [RecommendationList](./RecommendationList.md) as `rerank`

## Contains

- `criteria`: [DataMapSimpleItem](./DataMapSimpleItem.md), a list

## References

None: no property names another pattern instance.

## Referenced by

No property of another pattern names this pattern.
