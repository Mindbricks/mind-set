# HubEventSettings (brief)

**Level:** `section` · **Family:** [RealtimeHub](../ontology/families.md#realtimehub) (domain `Service`)

Full page: [HubEventSettings.md](./HubEventSettings.md) · Ontology: [HubEventSettings in Part 1](../ontology/HubEventSettings.md)

Configures standard events, auto-bridged DataObject events, custom events, and external Kafka events.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `enableTypingIndicator` | `Boolean` | no | `false` |  | When true, enables built-in typing/stopTyping events. |
| `enableRecordingIndicator` | `Boolean` | no | `false` |  | When true, enables built-in recording/stopRecording events for voice message recording state. |
| `enableReadReceipts` | `Boolean` | no | `false` |  | When true, enables built-in read receipt events. |
| `enableDeliveryReceipts` | `Boolean` | no | `false` |  | When true, enables built-in delivery receipt events. |
| `enablePresence` | `Boolean` | no | `false` |  | When true, enables built-in online and offline presence events: the server broadcasts `hub:online` { roomId, userId } to a room on a socket's first join of it |
| `autoBridgeDataEvents` | `Boolean` | no | `true` |  | When true (default), the hub subscribes to the Kafka create, update and delete events of every DataObject of its service (the room object, membership objects |
| `customEvents` | [`HubCustomEvent`](./HubCustomEvent.brief.md)[] | no |  |  | App-specific events beyond the standard set, each declared with a name, a direction and an ephemeral flag. |
| `kafkaEvents` | [`HubKafkaEvent`](./HubKafkaEvent.brief.md)[] | no |  |  | External Kafka topic events to bridge into hub rooms. |

## Constraints

`DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
