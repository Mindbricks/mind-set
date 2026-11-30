# HubHistorySettings (brief)

**Level:** `section` · **Family:** [RealtimeHub](../ontology/families.md#realtimehub) (domain `Service`)

Full page: [HubHistorySettings.md](./HubHistorySettings.md) · Ontology: [HubHistorySettings in Part 1](../ontology/HubHistorySettings.md)

Controls whether message history is sent to clients when they join a room.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `historyEnabled` | `Boolean` | no | `true` |  | When true, sends the most recent messages to a client when they join a room. |
| `historyLimit` | `Integer` | no | `50` |  | Number of most recent messages to send when a client joins a room. |

## Constraints

No rule beyond the property types is attributed to this pattern.
