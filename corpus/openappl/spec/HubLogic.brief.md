# HubLogic (brief)

**Level:** `section` · **Family:** [RealtimeHub](../ontology/families.md#realtimehub) (domain `Service`)

Full page: [HubLogic.md](./HubLogic.md) · Ontology: [HubLogic in Part 1](../ontology/HubLogic.md)

Server-side logic hooks for the hub.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `stateScript` | [`MScript`](./MScript.brief.md) | no |  |  | MScript called when a user joins a room or emits 'hub:requestState'. |
| `messageHandlers` | [`HubMessageHandler`](./HubMessageHandler.brief.md)[] | no |  |  | Array of message type interceptors. |
| `scheduledActions` | [`HubScheduledAction`](./HubScheduledAction.brief.md)[] | no |  |  | Array of interval-based actions that run while a room has connected users (or always if keepAlive is true). |

## Constraints

`DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
