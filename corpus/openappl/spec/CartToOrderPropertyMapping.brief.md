# CartToOrderPropertyMapping (brief)

**Level:** `subsection` · **Family:** [ShoppingCartConfig](../ontology/families.md#shoppingcartconfig) (domain `Service`)

Full page: [CartToOrderPropertyMapping.md](./CartToOrderPropertyMapping.md) · Ontology: [CartToOrderPropertyMapping in Part 1](../ontology/CartToOrderPropertyMapping.md)

Maps a cart property to an order property, optionally with a transformation.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `cartProperty` | `String` | yes | `null` |  | The cart property path to read from (e.g., 'grandTotalIncVat', 'userId', 'items'). |
| `orderProperty` | `String` | yes | `null` |  | The order property to write to (e.g., 'totalAmount', 'customerId'). |
| `transform` | [`MScript`](./MScript.brief.md) | no | `null` |  | Optional MScript expression to transform the value. |

## Constraints

`REQUIRED_FIELD_MISSING`

Messages and fixes: the full page.
