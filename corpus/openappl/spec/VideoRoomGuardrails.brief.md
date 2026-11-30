# VideoRoomGuardrails (brief)

**Level:** `section` · **Family:** [VideoRoom](../ontology/families.md#videoroom) (domain `Service`)

Full page: [VideoRoomGuardrails.md](./VideoRoomGuardrails.md) · Ontology: [VideoRoomGuardrails in Part 1](../ontology/VideoRoomGuardrails.md)

Safety limits for the room.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `maxParticipants` | `Integer` | no | `50` |  | Maximum concurrent SFU participants in a room session. |
| `maxPublishers` | `Integer` | no |  |  | Reserved on nodejs: intended maximum concurrent publishing participants. |
| `maxDurationMinutes` | `Integer` | no | `240` |  | Maximum room session duration in minutes; the session is force-ended when exceeded. |
| `emptyTimeoutSeconds` | `Integer` | no | `300` |  | Seconds an empty room (no connected participants) is kept alive before the session auto-ends. |
| `joinTokenTTLSeconds` | `Integer` | no | `600` |  | Validity window of a minted join token in seconds. |

## Constraints

No rule beyond the property types is attributed to this pattern.
