# ShoppingCartItemSettings (brief)

**Level:** `section` · **Family:** [ShoppingCartConfig](../ontology/families.md#shoppingcartconfig) (domain `Service`)

Full page: [ShoppingCartItemSettings.md](./ShoppingCartItemSettings.md) · Ontology: [ShoppingCartItemSettings in Part 1](../ontology/ShoppingCartItemSettings.md)

Configuration for cart line items.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `itemObjectSuffix` | `String` | no | `"Item"` |  | Suffix for the auto-generated CartItem DataObject name (default: 'Item'). |
| `supportCategory` | `Boolean` | no | `false` |  | Whether items track category for filtering and promotions. |
| `supportBrand` | `Boolean` | no | `false` |  | Whether items track brand for filtering and promotions. |
| `supportProductGroup` | `Boolean` | no | `false` |  | Whether items track product group ID for variant grouping in promotions. |
| `supportVendor` | `Boolean` | no | `false` |  | Whether items track vendor/supplier for marketplace scenarios. |
| `supportGiftItems` | `Boolean` | no | `false` |  | Whether items can be marked as promotional gifts. |
| `supportItemMetadata` | `Boolean` | no | `false` |  | Whether items have a metadata JSON field for custom data. |

## Constraints

No rule beyond the property types is attributed to this pattern.
