# VideoRoom (brief)

**Level:** `chapter` · **Family:** [VideoRoom](../ontology/families.md#videoroom) (domain `Service`)

Full page: [VideoRoom.md](./VideoRoom.md) · Ontology: [VideoRoom in Part 1](../ontology/VideoRoom.md)

Defines a video-conference / live-broadcast room surface for the service (docs/ADR-video-conference-pattern-family.md).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `roomBasics` | [`VideoRoomBasics`](./VideoRoomBasics.brief.md) | yes |  |  | Core identity of the video room: name, room kind (the family discriminator), and the video provider it runs on. |
| `roomSettings` | [`VideoRoomSettings`](./VideoRoomSettings.brief.md) | yes |  |  | Binds the room to an existing DataObject and configures the layered join-authorization flow (roomEligibility → absoluteRoles → checkRoles → checkScript → |
| `roomRoles` | [`VideoRoomRole`](./VideoRoomRole.brief.md)[] | no |  |  | Named media-capability sets (publish audio/video, screen share, subscribe, data channel, moderate, record, manage). |
| `sessionSettings` | [`VideoRoomSessionSettings`](./VideoRoomSessionSettings.brief.md) | no |  |  | Controls the auto-generated session persistence DataObjects ({name}RoomSession per room session, {name}RoomParticipant per join). |
| `recordingSettings` | [`VideoRoomRecordingSettings`](./VideoRoomRecordingSettings.brief.md) | no |  |  | Recording configuration — mode (composite / individual tracks / audio only) and the service bucket (remoteBuckets / nativeBuckets entry) recording artifacts |
| `broadcastSettings` | [`VideoRoomBroadcastSettings`](./VideoRoomBroadcastSettings.brief.md) | no |  |  | Live-broadcast delivery configuration — HLS output, DVR window, RTMP ingest for external encoders (OBS), latency mode, and simulcast push targets (YouTube Live |
| `aiPipeline` | [`VideoRoomAiPipeline`](./VideoRoomAiPipeline.brief.md) | no |  |  | The AI layer on top of the room: speech-to-text transcription, LLM meeting analysis (summary, action items, decisions, topics, custom prompts), and smart search |
| `eventSettings` | [`VideoRoomEventSettings`](./VideoRoomEventSettings.brief.md) | no |  |  | Kafka lifecycle event publication for the room (roomStarted, roomEnded, participantJoined/Left, recordingReady, broadcastStarted/Stopped, transcriptReady |
| `guardrails` | [`VideoRoomGuardrails`](./VideoRoomGuardrails.brief.md) | no |  |  | Safety limits for the room: participant/publisher caps, duration cap, empty-room timeout, and join-token TTL. |
| `meetingAgents` | [`VideoMeetingAgent`](./VideoMeetingAgent.brief.md)[] | no |  |  | AI meeting/voice agents that JOIN the room as participants (docs/ADR-video-live-ai-layer.md §4). |

## Constraints

`REQUIRED_FIELD_MISSING`, `DUPLICATE_ASSET_NAME`, `VIDEO_AI_PIPELINE_BRAND_UNSUPPORTED`, `VIDEO_AI_PROVIDER_NOT_FOUND`, `VIDEO_ANALYSIS_NEEDS_TRANSCRIPTION`, `VIDEO_BROADCAST_DVR_WINDOW_IGNORED`, `VIDEO_BROADCAST_LATENCY_MODE_IGNORED`, `VIDEO_BROADCAST_LATENCY_MODE_OVERRIDDEN`, `VIDEO_BROADCAST_MAX_VIEWERS_IGNORED`, `VIDEO_BROADCAST_SETTINGS_KIND_MISMATCH`, `VIDEO_EVENTS_REQUIRED_FOR_AI_PIPELINE`, `VIDEO_GUARDRAIL_MAX_PUBLISHERS_IGNORED`, `VIDEO_LIVE_TRANSLATION_NEEDS_LIVE_TRANSCRIPTION`, `VIDEO_LIVE_TRANSLATION_NO_LANGUAGES`, `VIDEO_MEDIA_ROUTING_NOT_IMPLEMENTED`, `VIDEO_MEETING_AGENT_BRAND_UNSUPPORTED`, `VIDEO_MEETING_AGENT_KIND_UNSUPPORTED`, `VIDEO_MEETING_AGENT_NEEDS_LIVE_TRANSCRIPTION`, `VIDEO_MEETING_AGENT_NOT_FOUND`, `VIDEO_MEETING_AGENT_SURFACE_NOT_DECLARED`, `VIDEO_MEETING_AGENT_VOICE_NO_PROVIDER`, `VIDEO_MEETING_AGENT_VOICE_NO_TTS_PROVIDER`, `VIDEO_P2P_EXCLUDES_AI_PIPELINE`, `VIDEO_P2P_EXCLUDES_RECORDING`, `VIDEO_P2P_ONLY_ONE_TO_ONE`, `VIDEO_PROVIDER_KIND_MISMATCH`, `VIDEO_PROVIDER_NOT_FOUND`, `VIDEO_RECORDING_BRAND_UNSUPPORTED`, `VIDEO_RECORDING_MODE_INDIVIDUAL_UNSUPPORTED`, `VIDEO_RECORDING_RETENTION_DAYS_IGNORED`, `VIDEO_ROOM_BUCKET_NOT_FOUND`, `VIDEO_ROOM_DATA_OBJECT_CONFLICT`, `VIDEO_ROOM_ROLE_NOT_FOUND`, `VIDEO_SEARCH_NEEDS_TRANSCRIPTION`, `VIDEO_SIMULCAST_BRAND_UNSUPPORTED`, `VIDEO_SMART_SEARCH_EMBEDDING_PROVIDER_IGNORED`, `VIDEO_TRANSCRIPTION_DIARIZATION_IGNORED`, `VIDEO_TRANSCRIPTION_NEEDS_RECORDING`

Messages and fixes: the full page.
