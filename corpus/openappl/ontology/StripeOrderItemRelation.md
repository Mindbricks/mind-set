# StripeOrderItemRelation

**Level:** `subsection` · **Family:** [ObjectSettings](./families.md#objectsettings) (domain `DataObject`)

**Specification:** [StripeOrderItemRelation in Part 2](../spec/StripeOrderItemRelation.md)

Declares the local join between an order and its order items: item[orderItemLocalKey] matches order[orderForeignKey]. When hasOrderItemRelation is true and both orderItemObject and orderItemLocalKey are set, the Node.js payment lifecycle of the checkout reads the order's items (read-only, at most 200 rows, oldest first) for two consumers only: the checkout lifecycle hooks, as the hook context name `orderItems`, and the payment lifecycle events (publishLifecycleEvents: true), as `data.orderItems`. Both carry `{ object, items, truncated, totalQuantity }`: `items` are the item rows, each with `_type` set to the item object name; `truncated` is true when the order has more than 200 items; `totalQuantity` is the sum of quantityProperty over `items`, or null without quantityProperty. A checkout with neither lifecycleHooks nor publishLifecycleEvents never reads the relation (no query runs on the payment path) and validation warns INERT_OPTION. The relation never reaches a payment provider request: there is no provider basket mapping (Stripe line_items, iyzico basketItems). The other target languages do not read it yet (port issues). The type is referenced by CheckoutConfig.orderItemRelation and legacy StripeOrderConfig.orderItemRelation; its retained name does not imply a Stripe-specific basket payload.

## Contained in

- [CheckoutConfig](./CheckoutConfig.md) as `orderItemRelation`

## Contains

No other pattern: every property is a value or a reference.

## References

- `orderItemObject` names an instance of [DataObject](./DataObject.md) (type [LocalDataObjectName](./LocalDataObjectName.md))
- `orderForeignKey` names an instance of [DataProperty](./DataProperty.md) (type [PropRefer](./PropRefer.md), chosen from `>basicSettings.name`)
- `orderItemLocalKey` names an instance of [DataProperty](./DataProperty.md) (type [PropRefer](./PropRefer.md), chosen from `orderItemObject`)
- `quantityProperty` names an instance of [DataProperty](./DataProperty.md) (type [PropRefer](./PropRefer.md), chosen from `orderItemObject`)
- `productIdProperty` names an instance of [DataProperty](./DataProperty.md) (type [PropRefer](./PropRefer.md), chosen from `orderItemObject`)

## Referenced by

No property of another pattern names this pattern.
