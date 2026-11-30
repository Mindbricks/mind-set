# ShoppingCartRedisSettings (brief)

**Level:** `section` · **Family:** [ShoppingCartConfig](../ontology/families.md#shoppingcartconfig) (domain `Service`)

Full page: [ShoppingCartRedisSettings.md](./ShoppingCartRedisSettings.md) · Ontology: [ShoppingCartRedisSettings in Part 1](../ontology/ShoppingCartRedisSettings.md)

Redis-first cart storage settings.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `enabled` | `Boolean` | no | `true` |  | Whether to use Redis for cart caching. |
| `keyPrefix` | `String` | no | `"cart:"` |  | Prefix for all Redis keys related to this cart type (e.g., 'cart:'). |
| `cartTtlSeconds` | `Integer` | no | `86400` |  | TTL for cart data in Redis. |
| `itemsTtlSeconds` | `Integer` | no | `86400` |  | Declared item-data TTL in seconds (schema default 86400). |
| `persistStrategy` | `RedisPersistStrategy` | no | `"onEveryChange"` | `onEveryChange`, `onCheckout`, `periodic`, `never` | Selects automatic cart/cartItem database mirroring in the nodejs generated service cart manager. onEveryChange is the default and retains best-effort lifecycle |
| `persistIntervalSeconds` | `Integer` | no | `null` |  | Declared interval in seconds for periodic cart persistence; nullable, default null. |
| `useHashForCart` | `Boolean` | no | `false` |  | Declared cart-header storage selector, default false. |
| `useListForItems` | `Boolean` | no | `false` |  | Declared item-index storage selector, default false. |

## Constraints

`INVALID_ENUM_VALUE`, `SHOPPING_CART_REDIS_INTERVAL_REQUIRED`, `SHOPPING_CART_REDIS_INVALID_TTL`

Messages and fixes: the full page.
