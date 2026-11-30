# RiskCalculationSpec (brief)

**Level:** `subsection` · **Family:** [ComputeJob](../ontology/families.md#computejob) (domain `Service`)

Full page: [RiskCalculationSpec.md](./RiskCalculationSpec.md) · Ontology: [RiskCalculationSpec in Part 1](../ontology/RiskCalculationSpec.md)

Type-specific spec for `risk-calculation` ComputeJobs — portfolio risk, pricing models, credit scoring, forecasting, actuarial. hybrid/generatedNative: the intended OpenAPPL compiler contract includes the risk schema, formula, scenario matrix, MC engine, parallel exec, AUDIT TRAIL (required), and explanation.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `riskSchema` | [`DataObjectName`](./DataObjectName.brief.md) | no |  |  | Name of the DataObject describing the risk inputs (DataObjectName). |
| `formula` | `String` | no |  |  | The auditable risk formula (generatedNative MScript/native — String in v1). |
| `scenarioMatrix` | `String` | no |  |  | The scenario matrix over which risk is evaluated (String in v1). |
| `monteCarlo` | `String` | no |  |  | Optional Monte Carlo configuration — delegates to a `simulation` spec (String in v1; delegated-spec reference is a later-wave refinement). |
| `auditTrail` | `Boolean` | no |  |  | Whether a full audit trail of inputs/intermediate values/outputs is recorded. |
| `explanation` | `Boolean` | no |  |  | When true, a human-readable explanation of the risk result is produced. |

## Constraints

`INVALID_DATA_OBJECT_NAME_FORMAT`

Messages and fixes: the full page.
