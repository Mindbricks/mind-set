# DecisionCapabilities (brief)

**Level:** `subsection` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

Full page: [DecisionCapabilities.md](./DecisionCapabilities.md) · Ontology: [DecisionCapabilities in Part 1](../ontology/DecisionCapabilities.md)

Per-entry capability flags for a DecisionProvider — which question types the adapter behind this entry supports and the ceilings it enforces (mirrors PaymentCapabilities).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `supportsNoul` | `Boolean` | no |  |  | Adapter supports `noul` questions — the probability 0..1 that a statement holds about the state. |
| `supportsChoice` | `Boolean` | no |  |  | Adapter supports `choice` questions — one key out of a criteria map, answered with the full probability distribution over the options. |
| `supportsScore` | `Boolean` | no |  |  | Adapter supports `score` questions — a (possibly fractional) position on 2..10 ordered levels. |
| `maxChoiceOptions` | `Integer` | no |  |  | Upper bound on the criteria map size of a single choice question (Jev: 255). |
| `contextTokenCeiling` | `Integer` | no |  |  | Upper bound on state + ALL questions of one request, in tokens (Jev: 65536). |
| `singleQuestionTokenCeiling` | `Integer` | no |  |  | Upper bound on state + the single longest question of one request, in tokens (Jev: 32768). |
| `probabilityDriftBand` | `Double` | no |  |  | Half-width of the band within which this provider's PROBABILITY is not reproducible across identical requests. |

## Constraints

No rule beyond the property types is attributed to this pattern.
