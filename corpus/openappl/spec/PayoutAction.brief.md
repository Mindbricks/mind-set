# PayoutAction (brief)

**Level:** `section` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [PayoutAction.md](./PayoutAction.md) · Ontology: [PayoutAction in Part 1](../ontology/PayoutAction.md)

**Extends:** [BusinessApiAction](./BusinessApiAction.brief.md)

Triggers a marketplace payout to a connected sub-merchant account via the bound PaymentProvider.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `providerName` | `String` | no |  |  | Lookup key into projectSettings.paymentProvidersSettings.paymentProviders[].name. |
| `connectedAccountProperty` | [`PropRefer`](./PropRefer.brief.md) | yes |  |  | Property holding the connected sub-merchant account id. |
| `amountProperty` | [`PropRefer`](./PropRefer.brief.md) | yes |  |  | Property holding the payout amount. |
| `currencyProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Property holding the currency. |
| `transferGroupProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Optional property holding a transfer group identifier for provider-side reporting (Stripe). |
| `metadataProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Optional property (or context value) holding an OBJECT passed to the provider as the payout's `metadata`, e.g. iyzico `{ paymentId }` / |
| `scheduledForProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Optional property holding the date-time the payout is scheduled for (`scheduledFor`). |
| `sourceOrderProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Optional property holding the id of the marketplace SALE row this payout settles, sent as `metadata.orderId`. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`, `INVALID_PROP_REFER_FORMAT`, `PAYOUT_ACTION_MISSING_AMOUNT`, `PAYOUT_ACTION_MISSING_CONNECTED_ACCOUNT`, `PAYOUT_ACTION_NO_PAYOUT_MODEL`

Messages and fixes: the full page.

Example, migration and notes: the full page.
