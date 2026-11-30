# VideoMeetingAnalysisSettings (brief)

**Level:** `subsection` · **Family:** [VideoRoom](../ontology/families.md#videoroom) (domain `Service`)

Full page: [VideoMeetingAnalysisSettings.md](./VideoMeetingAnalysisSettings.md) · Ontology: [VideoMeetingAnalysisSettings in Part 1](../ontology/VideoMeetingAnalysisSettings.md)

LLM meeting-analysis passes over the room transcript (requires aiPipeline.transcription.enabled).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `enabled` | `Boolean` | no | `false` |  | Master toggle for meeting analysis. |
| `providerName` | `String` | yes |  |  | Name of the LLM provider to analyze with (must match a projectSettings.aiProvidersSettings.aiProviders[].name). |
| `summary` | `Boolean` | no | `true` |  | Generate a meeting summary insight. |
| `actionItems` | `Boolean` | no | `true` |  | Extract action items (task, owner, due hint). |
| `decisions` | `Boolean` | no | `false` |  | Extract decisions made during the session. |
| `topics` | `Boolean` | no | `false` |  | Extract the topics discussed with time ranges. |
| `sentiment` | `Boolean` | no | `false` |  | Analyze overall and per-participant sentiment. |
| `customAnalyses` | [`VideoCustomAnalysis`](./VideoCustomAnalysis.brief.md)[] | no |  |  | Domain-specific analysis prompts beyond the built-in toggles. |
| `insightDataObjectName` | `String` | no |  |  | Override name for the auto-generated insight DataObject. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`, `DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
