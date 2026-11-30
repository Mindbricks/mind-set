# HubMessageHandler (brief)

**Level:** `subsection` · **Family:** [RealtimeHub](../ontology/families.md#realtimehub) (domain `Service`)

Full page: [HubMessageHandler.md](./HubMessageHandler.md) · Ontology: [HubMessageHandler in Part 1](../ontology/HubMessageHandler.md)

Intercepts a specific custom message type and routes it through an MScript before broadcast.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `messageType` | `String` | yes |  |  | The custom message type name to intercept. |
| `script` | [`MScript`](./MScript.brief.md) | yes |  |  | MScript called when a message of this type is received. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
