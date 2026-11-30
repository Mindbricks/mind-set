# EventSubTopic (brief)

**Level:** `section` · **Family:** [EventSubscription](../ontology/families.md#eventsubscription) (domain `Service`)

Full page: [EventSubTopic.md](./EventSubTopic.md) · Ontology: [EventSubTopic in Part 1](../ontology/EventSubTopic.md)

A Kafka topic included in this subscription.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | Client-facing event name emitted when a matching Kafka message arrives. |
| `dataObjectName` | [`DataObjectName`](./DataObjectName.brief.md) | yes |  |  | The DataObject this topic belongs to. |
| `topic` | `String` | yes |  |  | Kafka topic to subscribe to, written as the full topic name. |
| `description` | `String` | no |  |  | Human-readable description of this topic event. |
| `forceAccessLevel` | `DataObjectAccess` | no | `null` | `accessPrivate`, `accessProtected`, `accessPublic` | Override the DataObject's default access level for this specific topic. |
| `payloadMapping` | [`MScript`](./MScript.brief.md) | no |  |  | MScript expression that builds the client-facing payload from the event. |
| `excludeFields` | `String`[] | no |  |  | List of field names to strip from the payload before sending to clients. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`, `INVALID_DATA_OBJECT_NAME_FORMAT`

Messages and fixes: the full page.
