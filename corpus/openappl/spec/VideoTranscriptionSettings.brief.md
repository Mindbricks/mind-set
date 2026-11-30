# VideoTranscriptionSettings (brief)

**Level:** `subsection` · **Family:** [VideoRoom](../ontology/families.md#videoroom) (domain `Service`)

Full page: [VideoTranscriptionSettings.md](./VideoTranscriptionSettings.md) · Ontology: [VideoTranscriptionSettings in Part 1](../ontology/VideoTranscriptionSettings.md)

Speech-to-text configuration for the room.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `enabled` | `Boolean` | no | `false` |  | Master toggle for transcription. |
| `providerName` | `String` | yes |  |  | Name of the AI provider to transcribe with (must match a projectSettings.aiProvidersSettings.aiProviders[].name whose backend supports audio transcription). |
| `mode` | `VideoTranscriptionMode` | no | `"postSession"` | `postSession`, `live`, `both` | 'postSession' (default) = transcribe the recording artifact after the session ends (requires recordingSettings.enabled). 'live' = streaming captions during |
| `language` | `String` | no |  |  | BCP-47 language pin for the audio (e.g. 'en', 'tr', 'de'). |
| `diarization` | `Boolean` | no | `true` |  | Reserved speaker-diarization toggle (default true). |
| `transcriptDataObjectName` | `String` | no |  |  | Override name for the auto-generated transcript DataObject. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
