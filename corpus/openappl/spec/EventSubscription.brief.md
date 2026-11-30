# EventSubscription (brief)

**Level:** `chapter` · **Family:** [EventSubscription](../ontology/families.md#eventsubscription) (domain `Service`)

Full page: [EventSubscription.md](./EventSubscription.md) · Ontology: [EventSubscription in Part 1](../ontology/EventSubscription.md)

Defines a client-facing Kafka event subscription channel.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `basics` | [`EventSubBasics`](./EventSubBasics.brief.md) | yes |  |  | Core identity of the event subscription including its name, description, and transport protocol (WebSocket or SSE). |
| `topics` | [`EventSubTopic`](./EventSubTopic.brief.md)[] | no |  |  | An array of Kafka topics exposed through this subscription. |
| `auth` | [`EventSubAuth`](./EventSubAuth.brief.md) | yes |  |  | Authorization configuration for the subscription. |

## Constraints

`REQUIRED_FIELD_MISSING`, `DUPLICATE_ASSET_NAME`, `EVENT_SUB_TOPIC_OBJECT_UNRESOLVED`, `EXPLICIT_TOPIC_REQUIRED`, `INVALID_TRANSPORT`

Messages and fixes: the full page.
