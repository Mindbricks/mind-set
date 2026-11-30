# LedgerEntryMaturity (brief)

**Level:** `subsection` · **Family:** [ObjectSettings](../ontology/families.md#objectsettings) (domain `DataObject`)

Full page: [LedgerEntryMaturity.md](./LedgerEntryMaturity.md) · Ontology: [LedgerEntryMaturity in Part 1](../ontology/LedgerEntryMaturity.md)

Lot maturity.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `availableAtProperty` | `String` | no | `"availableAt"` |  | Name of the generated lot column carrying the maturity instant. |
| `defaultDelay` | `String` | no |  |  | ISO-8601 duration (e.g. 'P14D', 'PT1H') added to the credit instant when the earn call does not supply availableAt. |
| `cronExpression` | `String` | no | `"0 * * * *"` |  | Cron expression for the maturity job that flips due lots from pending to available and publishes the matured event. |

## Constraints

`INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
