# VideoRoomRecordingSettings (brief)

**Level:** `section` · **Family:** [VideoRoom](../ontology/families.md#videoroom) (domain `Service`)

Full page: [VideoRoomRecordingSettings.md](./VideoRoomRecordingSettings.md) · Ontology: [VideoRoomRecordingSettings in Part 1](../ontology/VideoRoomRecordingSettings.md)

Recording configuration for the room.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `enabled` | `Boolean` | no | `false` |  | Master toggle for recording capability on this room. |
| `autoRecord` | `Boolean` | no | `false` |  | When true, every room session records automatically from start to end. |
| `mode` | `VideoRecordingMode` | no | `"composite"` | `composite`, `individual`, `audioOnly` | What the egress records. 'composite' = one mixed grid video of the whole session (default); 'individual' = one file per participant track (best transcription |
| `bucketName` | `String` | yes |  |  | Name of the service bucket (a remoteBuckets[] or nativeBuckets[] entry in the SAME service) recording artifacts are uploaded to. |
| `retentionDays` | `Integer` | no |  |  | Reserved retention window in days. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
