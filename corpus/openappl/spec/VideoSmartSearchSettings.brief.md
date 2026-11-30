# VideoSmartSearchSettings (brief)

**Level:** `subsection` · **Family:** [VideoRoom](../ontology/families.md#videoroom) (domain `Service`)

Full page: [VideoSmartSearchSettings.md](./VideoSmartSearchSettings.md) · Ontology: [VideoSmartSearchSettings in Part 1](../ontology/VideoSmartSearchSettings.md)

Search over the room's transcripts and insights.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `enabled` | `Boolean` | no | `false` |  | Master toggle for smart search. |
| `indexTranscripts` | `Boolean` | no | `true` |  | Index transcript segments (requires aiPipeline.transcription.enabled). |
| `indexInsights` | `Boolean` | no | `true` |  | Index meeting-analysis insight rows (requires aiPipeline.meetingAnalysis.enabled). |
| `embeddingProviderName` | `String` | no |  |  | Optional name of an AI provider (projectSettings.aiProvidersSettings.aiProviders[].name) used to embed segments for semantic search. |

## Constraints

No rule beyond the property types is attributed to this pattern.
