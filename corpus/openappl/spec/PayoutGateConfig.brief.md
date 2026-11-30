# PayoutGateConfig (brief)

**Level:** `subsection` · **Family:** [ObjectSettings](../ontology/families.md#objectsettings) (domain `DataObject`)

Full page: [PayoutGateConfig.md](./PayoutGateConfig.md) · Ontology: [PayoutGateConfig in Part 1](../ontology/PayoutGateConfig.md)

Invoice-gated payout release (the TR marketplace MERCHANT model's mutabakat step).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `requiresIncomingInvoice` | `Boolean` | no |  |  | The gate switch. |
| `matchTolerance` | `Double` | no |  |  | Absolute amount tolerance (major units) for the invoice-total vs payout-amount comparison. |
| `onMismatch` | `PayoutMismatchAction` | no |  | `hold`, `notify` | What happens when an inbound invoice FROM THE RIGHT SELLER is present but mismatches (amount outside tolerance, or currency differs). `hold` (the default when |

## Constraints

`INVALID_ENUM_VALUE`

Messages and fixes: the full page.
