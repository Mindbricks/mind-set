# ShoppingCartProductCatalogSettings (brief)

**Level:** `section` · **Family:** [ShoppingCartConfig](../ontology/families.md#shoppingcartconfig) (domain `Service`)

Full page: [ShoppingCartProductCatalogSettings.md](./ShoppingCartProductCatalogSettings.md) · Ontology: [ShoppingCartProductCatalogSettings in Part 1](../ontology/ShoppingCartProductCatalogSettings.md)

Optional product catalog integration.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `useProductCatalog` | `Boolean` | no | `false` |  | Whether to integrate with a product DataObject for automatic item population. |
| `productDataObject` | [`DataObjectName`](./DataObjectName.brief.md) | no | `"product"` |  | The product catalog DataObject to fetch product details from. |
| `lookupField` | `ProductLookupField` | no | `"barcode"` | `id`, `barcode` | Field to use for product lookup: 'id' or 'barcode'. |
| `productMappings` | [`ProductFieldMappings`](./ProductFieldMappings.brief.md) | no | `{…}` |  | Which product fields to map to cart items. |

## Constraints

`INVALID_ENUM_VALUE`, `INVALID_DATA_OBJECT_NAME_FORMAT`, `SHOPPING_CART_PRODUCT_DATA_OBJECT_REQUIRED`

Messages and fixes: the full page.
