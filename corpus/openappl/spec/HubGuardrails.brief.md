# HubGuardrails (brief)

**Level:** `section` · **Family:** [RealtimeHub](../ontology/families.md#realtimehub) (domain `Service`)

Full page: [HubGuardrails.md](./HubGuardrails.md) · Ontology: [HubGuardrails in Part 1](../ontology/HubGuardrails.md)

Safety limits, rate controls, moderation settings, and caching for the hub.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `maxUsersPerRoom` | `Integer` | no | `1000` |  | Maximum number of concurrent users allowed in a single room. |
| `maxRoomsPerUser` | `Integer` | no | `50` |  | Maximum number of rooms a single user can be joined to simultaneously. |
| `messageRateLimit` | `Integer` | no | `60` |  | Maximum number of messages a single user can send per minute across all rooms; hub:send and the REST send share the budget. |
| `maxMessageSize` | `Integer` | no | `65536` |  | Maximum message payload size. |
| `connectionTimeout` | `Integer` | no | `300000` |  | Not enforced: no runtime reads this value, so an idle connection is never disconnected for inactivity. |
| `authCacheTTL` | `Integer` | no | `300` |  | Time-to-live in seconds for the Redis auth cache. |
| `globalModeration` | `Boolean` | no | `false` |  | When true, ALL messages in the hub require moderator approval before being broadcast, regardless of the sender's hubRole. |
| `defaultSilenced` | `Boolean` | no | `false` |  | When true, all users join rooms in a silenced state (canSend overridden to false) regardless of their hubRole. |

## Constraints

No rule beyond the property types is attributed to this pattern.
