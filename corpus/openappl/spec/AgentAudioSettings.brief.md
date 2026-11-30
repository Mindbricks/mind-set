# AgentAudioSettings (brief)

**Level:** `section` · **Family:** [AIAgent](../ontology/families.md#aiagent) (domain `Service`)

Full page: [AgentAudioSettings.md](./AgentAudioSettings.md) · Ontology: [AgentAudioSettings in Part 1](../ontology/AgentAudioSettings.md)

Audio generation or transcription parameters.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `direction` | `AgentAudioDirection` | yes |  | `tts`, `stt` | The audio processing direction: 'tts' converts text to speech audio, 'stt' converts speech audio to text. |
| `voice` | `String` | no |  |  | Voice identifier for TTS. |
| `outputFormat` | `AgentAudioOutputFormat` | no | `"mp3"` | `mp3`, `wav`, `opus`, `flac` | Audio output format for TTS: 'mp3', 'wav', 'opus', or 'flac'. |
| `language` | `String` | no |  |  | Language code for STT transcription (e.g., 'en', 'tr', 'de'). |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`

Messages and fixes: the full page.
