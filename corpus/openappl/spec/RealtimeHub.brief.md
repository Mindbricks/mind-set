# RealtimeHub (brief)

**Level:** `chapter` · **Family:** [RealtimeHub](../ontology/families.md#realtimehub) (domain `Service`)

Full page: [RealtimeHub.md](./RealtimeHub.md) · Ontology: [RealtimeHub in Part 1](../ontology/RealtimeHub.md)

Defines a bidirectional realtime communication hub powered by Socket.IO.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `hubBasics` | [`HubBasics`](./HubBasics.brief.md) | yes |  |  | Core identity of the realtime hub including its name and description. |
| `roomSettings` | [`HubRoomSettings`](./HubRoomSettings.brief.md) | yes |  |  | Configures room management, join authorization, and role assignment. |
| `hubRoles` | [`HubRole`](./HubRole.brief.md)[] | no |  |  | Named permission sets that control what users can do inside a room. |
| `messageSettings` | [`HubMessageSettings`](./HubMessageSettings.brief.md) | yes |  |  | Controls message structure, built-in message types (text, image, video, audio, etc.), cross-cutting features (reply threading, reactions, forwarded flag) |
| `eventSettings` | [`HubEventSettings`](./HubEventSettings.brief.md) | yes |  |  | Configures standard events (typing, presence, read/delivery receipts), auto-bridged DataObject CRUD events via Kafka, and custom or external Kafka events. |
| `historySettings` | [`HubHistorySettings`](./HubHistorySettings.brief.md) | yes |  |  | Controls whether message history is sent to clients when they join a room and how many recent messages to include. |
| `guardrails` | [`HubGuardrails`](./HubGuardrails.brief.md) | yes |  |  | Safety limits, rate controls, moderation settings, and auth caching for the hub. |
| `hubLogic` | [`HubLogic`](./HubLogic.brief.md) | no |  |  | Server-side logic hooks for intercepting custom messages with MScript, providing room state on join, and running scheduled interval actions. |
| `contentModeration` | [`ContentModeration`](./ContentModeration.brief.md) | no |  |  | Decision-moderated messages for this hub: objectModeration applied to hub messages. |

## Constraints

`REQUIRED_FIELD_MISSING`, `DUPLICATE_ASSET_NAME`, `DATA_OBJECT_NOT_FOUND`, `HUB_CUSTOM_FIELD_DEFAULT_INVALID`, `HUB_DATA_OBJECT_CONFLICT`, `HUB_NO_AUTH_PATH`, `HUB_ROLE_MODERATOR_READS`

Messages and fixes: the full page.
