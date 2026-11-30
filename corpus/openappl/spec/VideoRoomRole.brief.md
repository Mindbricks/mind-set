# VideoRoomRole (brief)

**Level:** `section` · **Family:** [VideoRoom](../ontology/families.md#videoroom) (domain `Service`)

Full page: [VideoRoomRole.md](./VideoRoomRole.md) · Ontology: [VideoRoomRole in Part 1](../ontology/VideoRoomRole.md)

Defines a named media-capability set for video room users.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | Unique role name, referenced by authSources/authScripts via their roomRole property. |
| `canPublishAudio` | `Boolean` | no | `true` |  | When true, the user may publish their microphone. |
| `canPublishVideo` | `Boolean` | no | `true` |  | When true, the user may publish their camera. |
| `canScreenShare` | `Boolean` | no | `false` |  | When true, the user may publish a screen-share track. |
| `canSubscribe` | `Boolean` | no | `true` |  | When true, the user receives other participants' tracks (or the HLS playback grant in a broadcast room). |
| `canUseDataChannel` | `Boolean` | no | `true` |  | When true, the user may send data-channel messages (in-room chat, reactions, live caption relay). |
| `canModerate` | `Boolean` | no | `false` |  | When true, the user can mute/remove other participants and approve pending speakers. |
| `canRecord` | `Boolean` | no | `false` |  | When true, the user can start/stop recording (when recordingSettings is enabled and autoRecord is false). |
| `canManageRoom` | `Boolean` | no | `false` |  | When true, the user can start/end the room session and start/stop broadcast outputs. |
| `hidden` | `Boolean` | no | `false` |  | When true, the user joins invisibly (not listed to other participants) — for observers, QA monitors, or service bots. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
