# LedgerAdditionalProperties (brief)

**Level:** `subsection` · **Family:** [ObjectSettings](../ontology/families.md#objectsettings) (domain `DataObject`)

Full page: [LedgerAdditionalProperties.md](./LedgerAdditionalProperties.md) · Ontology: [LedgerAdditionalProperties in Part 1](../ontology/LedgerAdditionalProperties.md)

Designer-declared extra columns on the generated satellite objects — full DataProperty declarations, relations included.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `entry` | [`DataProperty`](./DataProperty.brief.md)[] | no |  |  | Extra columns on the sys_<X>LedgerEntry lot object. |
| `movement` | [`DataProperty`](./DataProperty.brief.md)[] | no |  |  | Extra columns on the sys_<X>LedgerMovement append-only log object. |
| `reservation` | [`DataProperty`](./DataProperty.brief.md)[] | no |  |  | Extra columns on the sys_<X>LedgerReservation object (only meaningful when reservation.enabled). |

## Constraints

`DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
