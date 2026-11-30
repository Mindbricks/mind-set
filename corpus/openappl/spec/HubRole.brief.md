# HubRole (brief)

**Level:** `section` · **Family:** [RealtimeHub](../ontology/families.md#realtimehub) (domain `Service`)

Full page: [HubRole.md](./HubRole.md) · Ontology: [HubRole in Part 1](../ontology/HubRole.md)

Defines a named permission set for hub users.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | Unique role name. |
| `canRead` | `Boolean` | no | `true` |  | When true, the user receives the room: hub:history on join, hub:state, room broadcasts, and REST GET messages. |
| `canSend` | `Boolean` | no | `true` |  | When true, the user can send messages. |
| `allowedMessageTypes` | `String` | no |  |  | Comma-separated list of message types this role can send. |
| `moderated` | `Boolean` | no | `false` |  | When true, messages from users with this role are saved as 'pending' and require moderator approval before being broadcast to the room. |
| `canModerate` | `Boolean` | no | `false` |  | When true, the user can approve/reject pending messages, and block/silence other users. |
| `canDeleteAny` | `Boolean` | no | `false` |  | When true, the user can delete any message in the room (not just their own). |
| `canManageRoom` | `Boolean` | no | `false` |  | When true, the user can update room settings and kick users from the room. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
