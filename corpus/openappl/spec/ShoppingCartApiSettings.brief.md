# ShoppingCartApiSettings (brief)

**Level:** `section` · **Family:** [ShoppingCartConfig](../ontology/families.md#shoppingcartconfig) (domain `Service`)

Full page: [ShoppingCartApiSettings.md](./ShoppingCartApiSettings.md) · Ontology: [ShoppingCartApiSettings in Part 1](../ontology/ShoppingCartApiSettings.md)

Configuration for auto-generated cart management API routes.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `routePrefix` | `String` | no | `null` |  | Not read: no generator uses this value, so the cart routes always mount at /{cartObjectName} (basicSettings.cartObjectName, default 'cart'). |
| `rateLimiting` | `Boolean` | no | `false` |  | Nodejs, Python and Rust: true enables a rolling 60-second, in-process request budget shared across this generated cart router's routes. |
| `maxRequestsPerMinute` | `Integer` | no | `60` |  | Nodejs, Python and Rust request budget per rolling 60 seconds and per user/session owner when rateLimiting is true. |
| `enabledRoutes` | [`CartApiRoutes`](./CartApiRoutes.brief.md) | no | `{…}` |  | Which cart routes to generate. |

## Constraints

`SHOPPING_CART_INVALID_ROUTE_PREFIX`

Messages and fixes: the full page.

Example, migration and notes: the full page.
