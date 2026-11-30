# OptimizationObjective (brief)

**Level:** `subsection` · **Family:** [ComputeJob](../ontology/families.md#computejob) (domain `Service`)

Full page: [OptimizationObjective.md](./OptimizationObjective.md) · Ontology: [OptimizationObjective in Part 1](../ontology/OptimizationObjective.md)

The objective of an OptimizationSpec — whether to minimize or maximize, and the expression being optimized.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `sense` | `String` | no |  |  | Optimization sense: `min\|max`. |
| `expr` | `String` | no |  |  | The objective expression evaluated over the decision variables (String/MScript in v1). |

## Constraints

No rule beyond the property types is attributed to this pattern.
