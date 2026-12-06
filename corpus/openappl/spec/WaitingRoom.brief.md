# WaitingRoom (brief)

**Level:** `chapter` · **Family:** [WaitingRoom](../ontology/families.md#waitingroom) (domain `Service`)

Full page: [WaitingRoom.md](./WaitingRoom.md) · Ontology: [WaitingRoom in Part 1](../ontology/WaitingRoom.md)

A PULL-mode admission-control queue pattern (docs/ADR-async-job-orchestration-patterns.md, the WaitingRoom section) — the Taylor-Swift-ticketing turnstile.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `roomBasics` | [`WaitingRoomBasics`](./WaitingRoomBasics.brief.md) | yes |  |  | The waiting room's scalar identity + global policy (WaitingRoomBasics): name/codeName/description, the fairness policy (fifo default \| randomizedDraw to defeat |
| `rooms` | [`WaitingRoomStages`](./WaitingRoomStages.brief.md) | yes |  |  | The staged admission gates (WaitingRoomStages): an ordered list of N rooms (`stages`), each with an `admissionRatePerSecond` (the CEILING the adaptive metered |
| `token` | [`QueTokenSettings`](./QueTokenSettings.brief.md) | no |  |  | The admission token config (QueTokenSettings): the one-shot, time-boxed `ttlSeconds` and Redis-backed single-use semantics of the `QueToken` minted when |
| `targetApi` | [`WaitingRoomTargetBinding`](./WaitingRoomTargetBinding.brief.md) | yes |  |  | Binds the PUBLIC BusinessApi this room fronts (WaitingRoomTargetBinding): the target's `api` name (a businessLogic[] BusinessApi in THIS service) + |
| `positionChannel` | [`WaitingRoomPositionChannel`](./WaitingRoomPositionChannel.brief.md) | no |  |  | The room's OWN realtime/SSE position channel config (WaitingRoomPositionChannel): the channel/event name clients subscribe to for live position (ZRANK) + |

## Constraints

`REQUIRED_FIELD_MISSING`, `WAITINGROOM_NO_ROOMS`, `WAITINGROOM_ROOM_RATE_INVALID`, `WAITINGROOM_TARGET_API_MISSING`, `WAITINGROOM_TARGET_API_UNKNOWN`, `WAITINGROOM_TRANSPORT_NOT_SERVED`

Messages and fixes: the full page.
