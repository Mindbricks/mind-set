# VideoRoomControlAction (brief)

**Level:** `section` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [VideoRoomControlAction.md](./VideoRoomControlAction.md) · Ontology: [VideoRoomControlAction in Part 1](../ontology/VideoRoomControlAction.md)

**Extends:** [BusinessApiAction](./BusinessApiAction.brief.md)

Performs a provider control-plane operation on a declared VideoRoom.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `videoRoom` | `String` | yes |  |  | Name of the target VideoRoom (must match a service videoRooms[].roomBasics.name). |
| `operation` | `VideoRoomControlOperation` | yes |  | `createRoom`, `endRoom`, `removeParticipant`, `muteParticipant`, `startRecording`, `stopRecording`, `startBroadcast`, `stopBroadcast` | The control-plane operation to perform. |
| `roomId` | [`MScript`](./MScript.brief.md) | yes |  |  | MScript expression evaluating to the ID of the room record the operation targets. |
| `participantIdentity` | [`MScript`](./MScript.brief.md) | no |  |  | MScript expression evaluating to the target participant identity — required by removeParticipant / muteParticipant, ignored by the other operations. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
