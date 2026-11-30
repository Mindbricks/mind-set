# RefundAction (brief)

**Level:** `section` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [RefundAction.md](./RefundAction.md) · Ontology: [RefundAction in Part 1](../ontology/RefundAction.md)

**Extends:** [BusinessApiAction](./BusinessApiAction.brief.md)

Issues a refund against a prior captured payment via the bound PaymentProvider.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `providerName` | `String` | no |  |  | Lookup key into projectSettings.paymentProvidersSettings.paymentProviders[].name. |
| `paymentIntentIdProperty` | [`PropRefer`](./PropRefer.brief.md) | yes |  |  | Property holding the payment intent / payment ticket id to refund. |
| `refundAmountProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Optional property holding the partial refund amount. |
| `reasonProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Optional property holding a refund reason (one of duplicate, fraudulent, requested_by_customer, other). |
| `providerOnly` | `Boolean` | no | `false` |  | Opt-in (default false) for a refund-only service that owns no checkout object: the action refunds a payment another service charged, straight through |
| `ownershipGuard` | [`MScript`](./MScript.brief.md) | no |  |  | Required when `providerOnly` is true, ignored otherwise. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`, `INVALID_PROP_REFER_FORMAT`

Messages and fixes: the full page.

Example, migration and notes: the full page.
