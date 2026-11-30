# WaitingRoomBasics (brief)

**Level:** `section` · **Family:** [WaitingRoom](../ontology/families.md#waitingroom) (domain `Service`)

Full page: [WaitingRoomBasics.md](./WaitingRoomBasics.md) · Ontology: [WaitingRoomBasics in Part 1](../ontology/WaitingRoomBasics.md)

Defines a waiting room's identity, fairness policy and abandonment timeout.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | Unique waiting-room identifier within the service and the asset-name-path. |
| `codeName` | `String` | no |  |  | Optional machine code name override. |
| `description` | `Text` | no |  |  | Optional human-readable description of what high-demand event this room meters. |
| `fairnessPolicy` | `WaitingRoomFairnessPolicy` | no | `"fifo"` | `fifo`, `randomizedDraw` | How the metered promoter orders who gets admitted next out of the front room: `fifo` (default — strict arrival order, exact position) or `randomizedDraw` (a |
| `abandonmentTtlSeconds` | `Integer` | no | `120` |  | Abandonment / idle TTL in seconds: a waiter whose heartbeat stops (tab closed) or who idles past this window is dropped from its Redis room (its sorted-set |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
