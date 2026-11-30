# HubCustomEvent (brief)

**Level:** `subsection` · **Family:** [RealtimeHub](../ontology/families.md#realtimehub) (domain `Service`)

Full page: [HubCustomEvent.md](./HubCustomEvent.md) · Ontology: [HubCustomEvent in Part 1](../ontology/HubCustomEvent.md)

Declares an app-specific event that clients emit within the hub, for signals like game actions, cursor positions or custom notifications.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | Event name. |
| `description` | `String` | no |  |  | Human-readable description of when and why this event is emitted. |
| `ephemeral` | `Boolean` | no | `true` |  | Not read by any runtime: custom events are always broadcast only and never persisted, whatever this flag says. |
| `direction` | `HubEventDirection` | no | `"clientToRoom"` | `clientToRoom`, `serverToClient`, `serverToRoom` | Intended sender and audience. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
