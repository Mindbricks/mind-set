# LedgerConfig (brief)

**Level:** `subsection` · **Family:** [ObjectSettings](../ontology/families.md#objectsettings) (domain `DataObject`)

Full page: [LedgerConfig.md](./LedgerConfig.md) · Ontology: [LedgerConfig in Part 1](../ontology/LedgerConfig.md)

Configuration for the append-only ledger owned by each row of the decorated DataObject.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `ledgerName` | `String` | no |  |  | CodeName of this ledger, used to name the generated satellite objects, the API roster (earn<LedgerName>, consume<LedgerName>, ...), and the event topic prefix. |
| `unit` | [`LedgerUnit`](./LedgerUnit.brief.md) | yes |  |  | The unit of account (name + fixed-point scale). |
| `ownerKeyProperty` | [`PropRefer`](./PropRefer.brief.md) | no | `"id"` |  | The property whose value keys the satellite ownerId columns. |
| `balance` | [`LedgerBalance`](./LedgerBalance.brief.md) | no |  |  | The THREE-NUMBER balance contract (available / pending / reserved) and how the numbers are maintained (materialized owner-row columns vs derived-at-read). |
| `consumptionPolicy` | `LedgerConsumptionPolicy` | no | `"fifo"` | `fifo`, `fefo`, `lifo` | Order in which lots are drawn down by consume/reserve: fifo (default), fefo, or lifo. |
| `allowNegative` | `Boolean` | no | `false` |  | Whether the owner's available balance may go below zero. |
| `parties` | [`LedgerParties`](./LedgerParties.brief.md) | no |  |  | Names of the generated party-reference columns on movement rows — earn carries a SOURCE ref, consume/reserve carry a TARGET ref. |
| `entrySource` | [`LedgerEntrySource`](./LedgerEntrySource.brief.md) | no |  |  | The coarse source-reference line on the LOTS — the optional (owner, sourceRef) unique second idempotency line behind the movement-level idempotencyKey. |
| `entryMaturity` | [`LedgerEntryMaturity`](./LedgerEntryMaturity.brief.md) | no |  |  | Lot maturity: credited value that counts as PENDING until its availableAt instant passes. |
| `expiry` | [`LedgerExpiry`](./LedgerExpiry.brief.md) | no |  |  | Lot expiry sweep + pre-expiry reminders. |
| `reservation` | [`LedgerReservation`](./LedgerReservation.brief.md) | no |  |  | Two-phase holds (reserve / commitReservation / releaseReservation) with a stale-hold sweep. |
| `additionalProperties` | [`LedgerAdditionalProperties`](./LedgerAdditionalProperties.brief.md) | no |  |  | Designer-declared extra columns on the generated satellite objects — full DataProperty declarations, relations included. |
| `events` | [`LedgerEvents`](./LedgerEvents.brief.md) | no |  |  | Event emission settings — topic prefix, the opt-in balance-changed event, and event signing. |
| `generatedApis` | [`LedgerGeneratedApis`](./LedgerGeneratedApis.brief.md) | no |  |  | Per-API bindings for the generated roster, with the internal-call-first defaults and the idempotency contract. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`, `INVALID_PROP_REFER_FORMAT`, `LEDGER_API_BINDING_INERT`, `LEDGER_DERIVED_NEGATIVE_UNENFORCEABLE`, `LEDGER_EXPIRY_CONFIG_INERT`, `LEDGER_MATURITY_OVERRIDE_WITHOUT_CRON`, `LEDGER_OWNER_IDENTITY_UNINDEXED`, `LEDGER_OWNER_KEY_UNSUPPORTED`, `LEDGER_OWNER_NAME_COLLISION`, `LEDGER_REQUIRES_RELATIONAL_DB`, `LEDGER_RESERVATION_CONFIG_INERT`, `LEDGER_RESERVED_FIELD_COLLISION`, `LEDGER_REST_MUTATION_UNGATED`, `LEDGER_ROUTE_PATH_DROPS_URLPATH_PARAM`, `LEDGER_STEM_COLLISION`, `LEDGER_UNIT_SCALE_CONFLICT`, `LEDGER_UNIT_SCALE_MISSING`, `LEDGER_VOID_BY_SOURCE_LANGUAGE_UNSUPPORTED`

Messages and fixes: the full page.
