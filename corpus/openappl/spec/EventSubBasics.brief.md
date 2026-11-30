# EventSubBasics (brief)

**Level:** `section` · **Family:** [EventSubscription](../ontology/families.md#eventsubscription) (domain `Service`)

Full page: [EventSubBasics.md](./EventSubBasics.md) · Ontology: [EventSubBasics in Part 1](../ontology/EventSubBasics.md)

Core identity of the event subscription.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | Unique subscription identifier within the service. |
| `description` | `Text` | no |  |  | Human-readable description of the subscription's purpose. |
| `transport` | `EventSubTransport` | no | `"websocket"` | `websocket`, `sse` | The transport protocol for this subscription. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
