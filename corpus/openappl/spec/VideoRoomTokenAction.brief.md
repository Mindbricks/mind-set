# VideoRoomTokenAction (brief)

**Level:** `section` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [VideoRoomTokenAction.md](./VideoRoomTokenAction.md) · Ontology: [VideoRoomTokenAction in Part 1](../ontology/VideoRoomTokenAction.md)

**Extends:** [BusinessApiAction](./BusinessApiAction.brief.md)

Authorizes a room identity and mints its provider join token or broadcast playback grant.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `videoRoom` | `String` | yes |  |  | Name of the target VideoRoom (must match a service videoRooms[].roomBasics.name). |
| `roomId` | [`MScript`](./MScript.brief.md) | yes |  |  | MScript expression evaluating to the ID of the room record (an instance of the room's roomDataObject). |
| `identity` | [`MScript`](./MScript.brief.md) | no |  |  | MScript expression evaluating to the participant identity encoded in the token. |
| `displayName` | [`MScript`](./MScript.brief.md) | no |  |  | MScript expression evaluating to the participant's display name shown to other participants. |
| `roomRole` | `String` | no |  |  | Optional roomRole override (must match a roomRoles[].name). |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
