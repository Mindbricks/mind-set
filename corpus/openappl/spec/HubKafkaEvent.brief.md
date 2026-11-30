# HubKafkaEvent (brief)

**Level:** `subsection` · **Family:** [RealtimeHub](../ontology/families.md#realtimehub) (domain `Service`)

Full page: [HubKafkaEvent.md](./HubKafkaEvent.md) · Ontology: [HubKafkaEvent in Part 1](../ontology/HubKafkaEvent.md)

Bridges a Kafka topic message into the hub as a room-scoped event.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | Event name emitted to room clients when a matching Kafka message arrives. |
| `description` | `String` | no |  |  | Human-readable description of what this Kafka-bridged event represents. |
| `topic` | `String` | yes |  |  | Kafka topic to subscribe to. |
| `filterExpression` | [`MScript`](./MScript.brief.md) | no |  |  | MScript expression evaluated against each Kafka message to decide if it should be bridged. |
| `targetRoomExpression` | [`MScript`](./MScript.brief.md) | yes |  |  | MScript expression to extract the target room ID from the Kafka message. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
