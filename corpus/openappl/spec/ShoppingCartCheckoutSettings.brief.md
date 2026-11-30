# ShoppingCartCheckoutSettings (brief)

**Level:** `section` · **Family:** [ShoppingCartConfig](../ontology/families.md#shoppingcartconfig) (domain `Service`)

Full page: [ShoppingCartCheckoutSettings.md](./ShoppingCartCheckoutSettings.md) · Ontology: [ShoppingCartCheckoutSettings in Part 1](../ontology/ShoppingCartCheckoutSettings.md)

Configuration for cart-to-order checkout process.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `orderCreationMode` | `OrderCreationMode` | no | `"local"` | `local`, `remote`, `none` | How to create orders from cart: 'local' creates order in same service, 'remote' publishes event for external order service, 'none' skips order creation. |
| `orderDataObjectName` | `String` | no | `null` |  | Name of the order DataObject in this service. |
| `autoMapProperties` | `Boolean` | no | `true` |  | Local mode only: in orderCreationMode 'remote' no order is built here and this has no effect (validation warning SHOPPING_CART_REMOTE_MODE_LOCAL_ONLY_SETTING |
| `propertyMappings` | [`CartToOrderPropertyMapping`](./CartToOrderPropertyMapping.brief.md)[] | no | `[]` |  | Override specific cart-to-order property mappings when autoMapProperties isn't sufficient. |
| `orderDataClause` | [`MScript`](./MScript.brief.md) | no | `null` |  | Local mode only (in orderCreationMode 'remote' it has no effect: validation warning SHOPPING_CART_REMOTE_MODE_LOCAL_ONLY_SETTING). |
| `publishCheckoutEvent` | `Boolean` | no | `false` |  | Whether to publish a checkout completed event to Kafka. |
| `checkoutEventTopic` | `String` | no | `null` |  | Kafka topic for checkout events. |
| `initialOrderStatus` | `String` | no | `"pending"` |  | Initial status to set on created orders. |
| `externalCheckoutConsumer` | `Boolean` | no | `false` |  | Declares that the order service consuming this cart's checkout topic lives OUTSIDE this project (another project, an external system). |

## Constraints

`INVALID_ENUM_VALUE`, `DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
