# CleaningClassifySettings (brief)

**Level:** `subsection` · **Family:** [EventStream](../ontology/families.md#eventstream) (domain `Service`)

Full page: [CleaningClassifySettings.md](./CleaningClassifySettings.md) · Ontology: [CleaningClassifySettings in Part 1](../ontology/CleaningClassifySettings.md)

A classify cleaning rule: judges the rule's `field` with a decision provider and writes a judged column plus `<targetColumn>Confidence` and `<targetColumn>DecidedBy` (the pinned model).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `targetColumn` | `String` | yes |  |  | The judged column this rule produces. |
| `sourceKind` | `String` | no | `"enumerable"` |  | How the judged `field` is lowered: `enumerable` (default) classifies its distinct values once and broadcast-joins the labels; `freeText` would batch rows per |
| `providerName` | `String` | yes |  |  | Name of the `projectSettings.decisionProvidersSettings.decisionProviders[]` entry that judges the values. |
| `model` | `String` | no |  |  | The PINNED model version sent by this classify rule, overriding the provider entry's pin. |
| `question` | [`DecisionQuestion`](./DecisionQuestion.brief.md) | yes |  |  | The ONE typed question asked about each value (a DecisionQuestion): `noul` stores the decision as a boolean, `choice` stores the option key and needs an escape |
| `confidenceThreshold` | `Double` | no | `0.8` |  | Confidence at or above which an answer is stored as the label; below it the label stays null and only the confidence and model are recorded. |
| `maxDistinctValues` | `Integer` | no | `1000` |  | [enumerable] Ceiling on the distinct values one run classifies. |
| `declaredRecordsPerWindow` | `Integer` | no |  |  | [freeText] The record volume one cleaning window must judge. |
| `windowMinutes` | `Integer` | no |  |  | [freeText] The minutes one cleaning window may spend judging `declaredRecordsPerWindow` records. |
| `maxRecordChars` | `Integer` | no | `1000` |  | [freeText] The longest judged text, in characters; it sizes how many records fit one request (the batch is token-derived, at ~3.5 characters per token). |
| `requestsPerMinute` | `Integer` | no | `30` |  | [freeText] The provider request rate the budget assumes. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
