# RealtimeConfig (brief)

**Level:** `section` · **Family:** [ServiceSettings](../ontology/families.md#servicesettings) (domain `Service`)

Full page: [RealtimeConfig.md](./RealtimeConfig.md) · Ontology: [RealtimeConfig in Part 1](../ontology/RealtimeConfig.md)

Service-level configuration for the Socket.IO server powering realtime hubs.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `adapter` | `HubScalingAdapter` | no | `"redis"` | `redis`, `memory` | The Socket.IO adapter for multi-instance scaling. |
| `heartbeatInterval` | `Integer` | no | `25000` |  | How often the Socket.IO server sends heartbeat pings to connected clients, in milliseconds. |
| `heartbeatTimeout` | `Integer` | no | `20000` |  | How long the server waits for a heartbeat response before considering the client disconnected, in milliseconds. |
| `maxConnectionsPerUser` | `Integer` | no | `10` |  | Maximum number of concurrent Socket.IO connections allowed per authenticated user. |

## Constraints

`INVALID_ENUM_VALUE`

Messages and fixes: the full page.
