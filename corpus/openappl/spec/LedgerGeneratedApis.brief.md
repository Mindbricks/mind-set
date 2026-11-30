# LedgerGeneratedApis (brief)

**Level:** `subsection` · **Family:** [ObjectSettings](../ontology/families.md#objectsettings) (domain `DataObject`)

Full page: [LedgerGeneratedApis.md](./LedgerGeneratedApis.md) · Ontology: [LedgerGeneratedApis in Part 1](../ontology/LedgerGeneratedApis.md)

Per-API bindings for the generated roster.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `earn` | [`LedgerApiBinding`](./LedgerApiBinding.brief.md) | no |  |  | Credit a lot to an owner (source ref + required idempotencyKey; optional availableAt). |
| `consume` | [`LedgerApiBinding`](./LedgerApiBinding.brief.md) | no |  |  | Consume available value from an owner's lots per the consumptionPolicy (target ref + required idempotencyKey). |
| `reserve` | [`LedgerApiBinding`](./LedgerApiBinding.brief.md) | no |  |  | Place a two-phase hold on available value (target ref + required idempotencyKey; requires reservation.enabled). |
| `commitReservation` | [`LedgerApiBinding`](./LedgerApiBinding.brief.md) | no |  |  | Consume a hold by replaying its persisted allocation plan (per commitPolicy). |
| `releaseReservation` | [`LedgerApiBinding`](./LedgerApiBinding.brief.md) | no |  |  | Release a hold, restoring lots and balance in one transaction. |
| `getBalance` | [`LedgerApiBinding`](./LedgerApiBinding.brief.md) | no |  |  | Read the three-number balance — available (mature + unreserved), pending (unmatured), reserved — plus the computed spendable. |
| `listEntries` | [`LedgerApiBinding`](./LedgerApiBinding.brief.md) | no |  |  | List an owner's lots (remaining, maturity, expiry, source). |
| `adjust` | [`LedgerApiBinding`](./LedgerApiBinding.brief.md) | no |  |  | Operator correction: credit or debit outside the normal earn/consume flow, always with a required reason and idempotencyKey. |
| `voidBySource` | [`LedgerApiBinding`](./LedgerApiBinding.brief.md) | no |  |  | Reverse what ONE source credited to an owner (`void<LedgerName>BySource({ ownerId, sourceRef, sourceType?, idempotencyKey?, reason? })`), e.g. a refund |

## Constraints

No rule beyond the property types is attributed to this pattern.
