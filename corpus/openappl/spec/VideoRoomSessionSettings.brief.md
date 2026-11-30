# VideoRoomSessionSettings (brief)

**Level:** `section` · **Family:** [VideoRoom](../ontology/families.md#videoroom) (domain `Service`)

Full page: [VideoRoomSessionSettings.md](./VideoRoomSessionSettings.md) · Ontology: [VideoRoomSessionSettings in Part 1](../ontology/VideoRoomSessionSettings.md)

Controls the auto-generated session persistence DataObjects. {name}RoomSession holds one row per room session (start/end, peak participant count, recording storage keys, broadcast playback URL); {name}RoomParticipant holds one row per participant join (identity, roomRole, join/leave timestamps, publish stats).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `persistSessions` | `Boolean` | no | `true` |  | When true (default), a {name}RoomSession DataObject is auto-generated and one record is written per room session (created on roomStarted, finalized |
| `persistParticipants` | `Boolean` | no | `true` |  | When true (default), a {name}RoomParticipant DataObject is auto-generated and one record is written per participant join (finalized on leave with duration |
| `sessionDataObjectName` | `String` | no |  |  | Override name for the auto-generated session DataObject. |
| `participantDataObjectName` | `String` | no |  |  | Override name for the auto-generated participant DataObject. |

## Constraints

`INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
