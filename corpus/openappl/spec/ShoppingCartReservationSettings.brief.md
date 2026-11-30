# ShoppingCartReservationSettings (brief)

**Level:** `section` · **Family:** [ShoppingCartConfig](../ontology/families.md#shoppingcartconfig) (domain `Service`)

Full page: [ShoppingCartReservationSettings.md](./ShoppingCartReservationSettings.md) · Ontology: [ShoppingCartReservationSettings in Part 1](../ontology/ShoppingCartReservationSettings.md)

Opt-in TTL stock reservation.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `enabled` | `Boolean` | no | `false` |  | Turns TTL stock reservation on for this cart. |
| `ttlSeconds` | `Integer` | no | `900` |  | Reservation hold TTL in seconds for authenticated (user-owned) carts. |
| `guestTtlSeconds` | `Integer` | no | `300` |  | Reservation hold TTL in seconds for guest (session-owned) carts - the SHORT anti-hoarding hold. |
| `guestQuota` | [`CartGuestHoldQuota`](./CartGuestHoldQuota.brief.md) | no | `{"maxLines":20,"maxUnits":100}` |  | Per-session hold quota for guest carts - the second half of the anti-hoarding defense (a rotating session can still multiply holds, but each rotation is bounded |
| `reconcileIntervalSeconds` | `Integer` | no | `300` |  | How long a seeded counter is trusted before it is lazily re-seeded (reconciled) from the catalogue row on the next reservation touch. |

## Constraints

No rule beyond the property types is attributed to this pattern.
