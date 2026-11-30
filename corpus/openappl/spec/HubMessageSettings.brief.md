# HubMessageSettings (brief)

**Level:** `section` · **Family:** [RealtimeHub](../ontology/families.md#realtimehub) (domain `Service`)

Full page: [HubMessageSettings.md](./HubMessageSettings.md) · Ontology: [HubMessageSettings in Part 1](../ontology/HubMessageSettings.md)

Controls message structure and persistence.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `dataObjectName` | `String` | no |  |  | Name for the auto-generated Message DataObject. |
| `messageTypes` | `HubMessageType`[] | no |  | 9 values, see [HubMessageType](./HubMessageSettings.md#hubmessagetype) | Built-in message types to support in this hub. |
| `enableReplyTo` | `Boolean` | no | `false` |  | When true, adds a 'replyTo' JSON field to all messages for threading/reply support. |
| `enableReaction` | `Boolean` | no | `false` |  | When true, adds a 'reaction' JSON array field to all messages for emoji reactions. |
| `enableForwarded` | `Boolean` | no | `false` |  | When true, adds a 'forwarded' Boolean field to all messages indicating if the message was forwarded from another room. |
| `customMessageTypes` | [`HubCustomMessageType`](./HubCustomMessageType.brief.md)[] | no |  |  | App-specific message types beyond the built-in set. |

## Constraints

`INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`, `DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
