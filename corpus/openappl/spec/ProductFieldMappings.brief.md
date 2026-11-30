# ProductFieldMappings (brief)

**Level:** `subsection` · **Family:** [ShoppingCartConfig](../ontology/families.md#shoppingcartconfig) (domain `Service`)

Full page: [ProductFieldMappings.md](./ProductFieldMappings.md) · Ontology: [ProductFieldMappings in Part 1](../ontology/ProductFieldMappings.md)

Declares product DataObject property-name mappings.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `barcodeField` | `String` | no | `"barcode"` |  | Product property for barcode (default: 'barcode'). |
| `nameField` | `String` | no | `"name"` |  | Product property for name (default: 'name'). |
| `imageField` | `String` | no | `"image"` |  | Declared product-property name for a product image URL (schema default 'image'). |
| `descriptionField` | `String` | no | `"description"` |  | Product property for description (default: 'description'). |
| `categoryField` | `String` | no | `"category"` |  | Product property for category (default: 'category'). |
| `brandField` | `String` | no | `"brand"` |  | Product property for brand (default: 'brand'). |
| `productGroupField` | `String` | no | `"productGroup"` |  | Product property for product group (default: 'productGroup'). |
| `priceField` | `String` | no | `"price"` |  | Product property for price (default: 'price'). |
| `vatRateField` | `String` | no | `"vatRate"` |  | Product property for VAT rate (default: 'vatRate'). |
| `discountPercentField` | `String` | no | `"discountPercent"` |  | Declared product-property name for a product discount percentage (schema default 'discountPercent'). |
| `vendorField` | `String` | no | `"vendor"` |  | Product property for vendor (default: 'vendor'). |
| `weightField` | `String` | no | `"weight"` |  | Declared product-property name for product weight (schema default 'weight'). |
| `lengthField` | `String` | no | `"length"` |  | Declared product-property name for product length (schema default 'length'). |
| `widthField` | `String` | no | `"width"` |  | Declared product-property name for product width (schema default 'width'). |
| `heightField` | `String` | no | `"height"` |  | Declared product-property name for product height (schema default 'height'). |
| `earnedPointsField` | `String` | no | `"earnedPoints"` |  | Declared product-property name for product loyalty points (schema default 'earnedPoints'). |
| `stockField` | `String` | no |  |  | OPT-IN stock mapping: product property holding the directly available stock (units that may still be reserved). |
| `capacityField` | `String` | no |  |  | OPT-IN stock mapping: product property holding the TOTAL capacity (availability is capacity minus soldCountField, or capacity alone when no soldCountField |
| `soldCountField` | `String` | no |  |  | OPT-IN stock mapping: product property counting units already sold; only meaningful together with capacityField (availability = capacity - soldCount). |

## Constraints

No rule beyond the property types is attributed to this pattern.
