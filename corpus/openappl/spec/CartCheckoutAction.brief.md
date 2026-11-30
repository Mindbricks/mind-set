# CartCheckoutAction (brief)

**Level:** `section` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [CartCheckoutAction.md](./CartCheckoutAction.md) · Ontology: [CartCheckoutAction in Part 1](../ontology/CartCheckoutAction.md)

**Extends:** [BusinessApiAction](./BusinessApiAction.brief.md)

Processes shopping cart checkout.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `stage` | `CartCheckoutStage` | no | `"process"` | `validate`, `process`, `finalize` | The checkout stage: 'validate' for validation only, 'process' for full checkout processing, 'finalize' for final order creation. |
| `clearCartAfterCheckout` | `Boolean` | no | `true` |  | If true, clear the cart after successful checkout. |
| `recordPromotionUsage` | `Boolean` | no | `true` |  | If true, record promotion usage at checkout: inside the checkout claim, the usageCount of each campaign the checkout used is incremented once (guarded by its |

## Constraints

`INVALID_ENUM_VALUE`, `CART_ACTION_ON_NON_CART_OBJECT`

Messages and fixes: the full page.

Example, migration and notes: the full page.
