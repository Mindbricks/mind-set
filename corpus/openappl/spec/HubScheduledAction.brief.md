# HubScheduledAction (brief)

**Level:** `subsection` · **Family:** [RealtimeHub](../ontology/families.md#realtimehub) (domain `Service`)

Full page: [HubScheduledAction.md](./HubScheduledAction.md) · Ontology: [HubScheduledAction in Part 1](../ontology/HubScheduledAction.md)

A recurring action that runs on an interval for each active room.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | Unique identifier for this scheduled action. |
| `intervalMs` | `Integer` | no | `1000` |  | Interval in milliseconds between script invocations. |
| `keepAlive` | `Boolean` | no | `false` |  | When true, the scheduled action keeps running even when no users are connected to the room. |
| `script` | [`MScript`](./MScript.brief.md) | yes |  |  | MScript called on each interval tick. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.

Example, migration and notes: the full page.
