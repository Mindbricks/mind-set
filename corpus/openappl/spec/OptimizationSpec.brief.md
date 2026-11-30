# OptimizationSpec (brief)

**Level:** `subsection` · **Family:** [ComputeJob](../ontology/families.md#computejob) (domain `Service`)

Full page: [OptimizationSpec.md](./OptimizationSpec.md) · Ontology: [OptimizationSpec in Part 1](../ontology/OptimizationSpec.md)

Type-specific spec for `optimization` ComputeJobs — routing, scheduling, allocation, pricing, constraint solving. generatedNative problem + library solver: the intended OpenAPPL compiler contract includes the decision variables, constraints, objective, solver selection, and input/solution mapping plus explainability; the solver crate/package does the search.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `decisionVariables` | `String`[] | no |  |  | List of decision variables the solver optimizes over. |
| `constraints` | `String`[] | no |  |  | List of constraints the solution must satisfy. |
| `objective` | [`OptimizationObjective`](./OptimizationObjective.brief.md) | no |  |  | The objective function (sense + expression) — OptimizationObjective. |
| `solver` | `String` | no |  |  | Solver backend: `or-tools\|scipy\|pulp\|custom`. |
| `timeLimit` | `String` | no |  |  | Wall-clock time limit for the solve (e.g. `30s`). |
| `inputMapping` | `String` | no |  |  | Mapping of job input onto the problem's data (String/MScript in v1). |
| `solutionMapping` | `String` | no |  |  | Mapping of the solver's solution onto the result summary (String/MScript in v1). |
| `explainability` | `Boolean` | no |  |  | When true, an explanation of the solution (binding constraints, sensitivity) is produced. |

## Constraints

No rule beyond the property types is attributed to this pattern.
