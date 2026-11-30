# Marketplace (brief)

**Level:** `section` · **Family:** [ObjectSettings](../ontology/families.md#objectsettings) (domain `DataObject`)

Full page: [Marketplace.md](./Marketplace.md) · Ontology: [Marketplace in Part 1](../ontology/Marketplace.md)

Provider-neutral marketplace activation for a DataObject.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `objectIsMarketplaceObject` | `Boolean` | yes |  |  | Enables marketplace flows for this object. |
| `configuration` | [`MarketplaceConfig`](./MarketplaceConfig.brief.md) | no |  |  | The MarketplaceConfig binding seller-account / amount / fee properties to the provider's marketplace surface. |

## Constraints

`REQUIRED_FIELD_MISSING`

Messages and fixes: the full page.
