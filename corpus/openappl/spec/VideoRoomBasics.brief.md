# VideoRoomBasics (brief)

**Level:** `section` · **Family:** [VideoRoom](../ontology/families.md#videoroom) (domain `Service`)

Full page: [VideoRoomBasics.md](./VideoRoomBasics.md) · Ontology: [VideoRoomBasics in Part 1](../ontology/VideoRoomBasics.md)

Core identity of the video room.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | Unique room identifier within the service. |
| `description` | `Text` | no |  |  | Human-readable description of the room's purpose. |
| `roomKind` | `VideoRoomKind` | no | `"groupMeeting"` | `oneToOne`, `groupMeeting`, `webinar`, `broadcast` | The family discriminator. 'oneToOne' = SFU call capped at 2 participants, everyone publishes. 'groupMeeting' = interactive SFU meeting, everyone may publish. |
| `providerName` | `String` | yes |  |  | Name of the video provider this room runs on (must match a projectSettings.videoProvidersSettings.videoProviders[].name). |
| `mediaRouting` | `VideoMediaRoutingMode` | no | `"sfu"` | `sfu`, `p2p`, `auto` | Intended media-routing policy for interactive room kinds. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
