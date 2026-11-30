# VideoRoomAiPipeline (brief)

**Level:** `section` · **Family:** [VideoRoom](../ontology/families.md#videoroom) (domain `Service`)

Full page: [VideoRoomAiPipeline.md](./VideoRoomAiPipeline.md) · Ontology: [VideoRoomAiPipeline in Part 1](../ontology/VideoRoomAiPipeline.md)

The AI layer on top of the video room (docs/ADR-video-conference-pattern-family.md §8) — pure composition of existing OpenAPPL layers, no new provider system. transcription turns the session's audio into {name}Transcript segment rows (speech-to-text via a NAMED projectSettings.aiProvidersSettings provider); liveTranslation translates the live captions into target languages on the room data channel; meetingAnalysis runs LLM passes over the transcript into {name}MeetingInsight rows; smartSearch indexes transcripts + insights into the project Elasticsearch (optionally with embeddings for semantic search).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `transcription` | [`VideoTranscriptionSettings`](./VideoTranscriptionSettings.brief.md) | no |  |  | Speech-to-text over the room session. |
| `liveTranslation` | [`VideoLiveTranslationSettings`](./VideoLiveTranslationSettings.brief.md) | no |  |  | Live translation of the room's captions into target languages, relayed on the room data channel. |
| `meetingAnalysis` | [`VideoMeetingAnalysisSettings`](./VideoMeetingAnalysisSettings.brief.md) | no |  |  | LLM analysis passes over the transcript — summary, action items, decisions, topics, sentiment, plus custom prompts. |
| `smartSearch` | [`VideoSmartSearchSettings`](./VideoSmartSearchSettings.brief.md) | no |  |  | Keyword (and optionally semantic) search over transcripts and insights, indexed into the project Elasticsearch and exposed on the room's auto search route. |

## Constraints

No rule beyond the property types is attributed to this pattern.
