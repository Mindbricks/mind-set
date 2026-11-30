# LedgerBalance (brief)

**Level:** `subsection` · **Family:** [ObjectSettings](../ontology/families.md#objectsettings) (domain `DataObject`)

Full page: [LedgerBalance.md](./LedgerBalance.md) · Ontology: [LedgerBalance in Part 1](../ontology/LedgerBalance.md)

Defines the available, pending and reserved balances returned by getBalance.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `mode` | `LedgerBalanceMode` | no | `"materialized"` | `materialized`, `derived` | materialized (owner-row columns, CAS-updated — the default) or derived (computed from lots at read time; requires allowNegative: true). |
| `availableProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Owner-row column (PropRefer) carrying the running AVAILABLE number — mature and unreserved value, the only number a spend may draw on. |
| `pendingProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Owner-row column (PropRefer) carrying the running PENDING number — credited but unmatured value (lots whose availableAt has not passed). |
| `reservedProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Owner-row column (PropRefer) carrying the running RESERVED number — value held by open reservations. |
| `lifetimeCreditedProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Optional owner-row column (PropRefer) accumulating every credit ever earned (never decremented). |
| `lifetimeConsumedProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Optional owner-row column (PropRefer) accumulating every consumption ever committed (never decremented). |
| `invariantCheckCron` | `String` | no |  |  | Cron expression for the verifyInvariants job: re-derive available/pending/reserved from the lots and compare against the materialized columns, reporting drift. |

## Constraints

`INVALID_ENUM_VALUE`, `INVALID_PROP_REFER_FORMAT`

Messages and fixes: the full page.
