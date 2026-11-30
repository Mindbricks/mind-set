# VideoRoomEventSettings (brief)

**Level:** `section` · **Family:** [VideoRoom](../ontology/families.md#videoroom) (domain `Service`)

Full page: [VideoRoomEventSettings.md](./VideoRoomEventSettings.md) · Ontology: [VideoRoomEventSettings in Part 1](../ontology/VideoRoomEventSettings.md)

Kafka lifecycle event publication for the room.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `publishLifecycleEvents` | `Boolean` | no | `true` |  | When true (default), the room publishes its lifecycle events to Kafka. |

## Constraints

No rule beyond the property types is attributed to this pattern.
