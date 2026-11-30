# LedgerReservation (brief)

**Level:** `subsection` · **Family:** [ObjectSettings](../ontology/families.md#objectsettings) (domain `DataObject`)

Full page: [LedgerReservation.md](./LedgerReservation.md) · Ontology: [LedgerReservation in Part 1](../ontology/LedgerReservation.md)

Two-phase holds: reserve places a hold (available → reserved), commitReservation consumes it, releaseReservation returns it.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `enabled` | `Boolean` | no | `false` |  | Enables two-phase holds for this ledger (generates the sys_<X>LedgerReservation object and the reserve/commitReservation/releaseReservation APIs). |
| `staleAfterSeconds` | `Integer` | no | `172800` |  | Seconds after which an open hold counts as stale and the sweep releases it. |
| `sweepCron` | `String` | no | `"0 * * * *"` |  | Cron expression for the sweepReservations job. |
| `referenceProperty` | `String` | no |  |  | Name of the generated reservation column carrying the caller's business ref for the hold. |
| `kindProperty` | `String` | no |  |  | Optional name of a generated reservation column carrying a caller-defined kind discriminator (e.g. 'payout', 'checkout'). |
| `commitPolicy` | `LedgerCommitPolicy` | no | `"exact"` | `exact`, `partial` | exact (commit consumes exactly the reserved amount — the default) or partial (commit may consume less; the remainder is released in the same transaction). |

## Constraints

`INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
