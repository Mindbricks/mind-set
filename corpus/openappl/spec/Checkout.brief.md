# Checkout (brief)

**Level:** `section` · **Family:** [ObjectSettings](../ontology/families.md#objectsettings) (domain `DataObject`)

Full page: [Checkout.md](./Checkout.md) · Ontology: [Checkout in Part 1](../ontology/Checkout.md)

Provider-neutral one-time-payment activation for a DataObject.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `objectIsAnOrderObject` | `Boolean` | yes |  |  | Enables one-time-payment logic for this object. |
| `configuration` | [`CheckoutConfig`](./CheckoutConfig.brief.md) | no |  |  | The CheckoutConfig describing how this object maps onto the provider's payment intent (amount property, currency property, status mapping, lifecycle hooks). |

## Constraints

`REQUIRED_FIELD_MISSING`

Messages and fixes: the full page.
