# CartValidationAction (brief)

**Level:** `section` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [CartValidationAction.md](./CartValidationAction.md) · Ontology: [CartValidationAction in Part 1](../ontology/CartValidationAction.md)

**Extends:** [BusinessApiAction](./BusinessApiAction.brief.md)

Validates a shopping cart before checkout.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `validations` | `CartValidationType`[] | no | `["itemsExist","stockAvailable","pricesValid"]` | `itemsExist`, `stockAvailable`, `pricesValid`, `minimumOrderMet`, `shippingAddressValid`, `promotionsValid` | Array of validation types to perform. |
| `failFast` | `Boolean` | no | `true` |  | If true, stop validation on first failure. |

## Constraints

`INVALID_ENUM_VALUE`, `CART_ACTION_ON_NON_CART_OBJECT`

Messages and fixes: the full page.

Example, migration and notes: the full page.
