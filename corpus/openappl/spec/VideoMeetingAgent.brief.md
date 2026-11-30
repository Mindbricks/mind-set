# VideoMeetingAgent (brief)

**Level:** `section` · **Family:** [VideoRoom](../ontology/families.md#videoroom) (domain `Service`)

Full page: [VideoMeetingAgent.md](./VideoMeetingAgent.md) · Ontology: [VideoMeetingAgent in Part 1](../ontology/VideoMeetingAgent.md)

An AI meeting/voice agent that joins the video room as a participant (docs/ADR-video-live-ai-layer.md §4). agentName references an aiAgents agent deployed in the owning service.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `agentName` | `String` | yes |  |  | Name of the aiAgents agent this participant runs. |
| `displayName` | `String` | no |  |  | Participant name shown to other participants in the room. |
| `roomRoleName` | `String` | no |  |  | roomRole (from roomRoles[].name) granted to the agent participant. |
| `autoJoin` | `Boolean` | no | `true` |  | When true (default), the agent joins as soon as the live worker claims the room session. |
| `respondTo` | `VideoMeetingAgentRespondPolicy` | no | `"mention"` | `mention`, `directMessage`, `always` | Turn policy. 'mention' (default) = respond when a final utterance contains the agent's display name; 'directMessage' = respond only to data-channel messages |
| `voiceEnabled` | `Boolean` | no | `false` |  | When true, the agent speaks its replies: the reply text is synthesized to speech and pushed to a published audio track. |
| `voice` | `String` | no |  |  | TTS voice name for the spoken reply (provider-specific). |
| `language` | `String` | no |  |  | BCP-47 language the agent replies in (e.g. 'en', 'tr'). |
| `bargeIn` | `Boolean` | no | `true` |  | When true (default), sustained human speech while this voice agent is talking cancels its in-flight TTS reply (barge-in / turn-taking). |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
