# QueTokenSettings (brief)

**Level:** `section` · **Family:** [WaitingRoom](../ontology/families.md#waitingroom) (domain `Service`)

Full page: [QueTokenSettings.md](./QueTokenSettings.md) · Ontology: [QueTokenSettings in Part 1](../ontology/QueTokenSettings.md)

The admission token config of a WaitingRoom (section): the one-shot, time-boxed `ttlSeconds` and Redis-backed `singleUse` semantics of the QueToken minted when a waiter reaches final admission.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `ttlSeconds` | `Integer` | no | `300` |  | The time-box (seconds) of the one-shot QueToken minted on final admission: the admitted client must call the bound target BusinessApi within this window |
| `singleUse` | `Boolean` | no | `true` |  | When true (default), the token is consumed on first use — the target's QueToken gate atomically deletes the Redis key on a successful check, so a replay |

## Constraints

No rule beyond the property types is attributed to this pattern.
