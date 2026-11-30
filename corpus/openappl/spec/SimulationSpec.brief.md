# SimulationSpec (brief)

**Level:** `subsection` · **Family:** [ComputeJob](../ontology/families.md#computejob) (domain `Service`)

Full page: [SimulationSpec.md](./SimulationSpec.md) · Ontology: [SimulationSpec in Part 1](../ontology/SimulationSpec.md)

Type-specific spec for `simulation` ComputeJobs — Monte Carlo, agent/state-step, time-series simulation. hybrid/generatedNative: the intended OpenAPPL compiler contract includes the MC/state/time-step loop, seed handling, scenario config, parallel exec, and aggregation.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `method` | `String` | no |  |  | Simulation method: `monte-carlo\|discrete-event\|agent\|time-step`. |
| `model` | `String` | no |  |  | The state/step body of the simulation (generatedNative MScript/native — String in v1). |
| `iterations` | `Integer` | no |  |  | Number of iterations / scenarios to run. |
| `seed` | `Integer` | no |  |  | Random seed for reproducibility. |
| `scenarioConfig` | `String` | no |  |  | Scenario configuration (parameter ranges/distributions) — String in v1. |
| `aggregation` | `String` | no |  |  | How per-iteration outputs are aggregated into the result (String in v1). |

## Constraints

No rule beyond the property types is attributed to this pattern.
