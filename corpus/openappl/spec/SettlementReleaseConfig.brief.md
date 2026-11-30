# SettlementReleaseConfig (brief)

**Level:** `subsection` · **Family:** [ObjectSettings](../ontology/families.md#objectsettings) (domain `DataObject`)

Full page: [SettlementReleaseConfig.md](./SettlementReleaseConfig.md) · Ontology: [SettlementReleaseConfig in Part 1](../ontology/SettlementReleaseConfig.md)

When a providerSplit marketplace sale's seller share is released (MarketplaceConfig.settlementRelease).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `mode` | `SettlementReleaseMode` | no |  | `onCapture`, `onDate`, `onStatus`, `manual` | Release trigger. `onCapture`: release as soon as the sale is captured (the next scheduler tick sends it). `onDate`: hold until now >= the sale row's |
| `releaseAtProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | (mode=onDate, REQUIRED) Property of this object holding the release date-time, e.g. the experience end. |
| `statusProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | (mode=onStatus, REQUIRED) Property of this object holding the sale's business status (an Enum or String), e.g. the experience state. |
| `releaseOnStatus` | `String`[] | no |  |  | (mode=onStatus, REQUIRED) The status value(s) of statusProperty that release the share, compared exactly (case-sensitive) with the stored value. |

## Constraints

`INVALID_ENUM_VALUE`, `INVALID_PROP_REFER_FORMAT`

Messages and fixes: the full page.
