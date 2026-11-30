# SubscriptionAction (brief)

**Level:** `section` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [SubscriptionAction.md](./SubscriptionAction.md) · Ontology: [SubscriptionAction in Part 1](../ontology/SubscriptionAction.md)

**Extends:** [BusinessApiAction](./BusinessApiAction.brief.md)

Creates, updates, cancels, or refreshes a recurring subscription against the bound PaymentProvider.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `providerName` | `String` | no |  |  | Lookup key into projectSettings.paymentProvidersSettings.paymentProviders[].name. |
| `stage` | `PaymentStage` | no | `"subscribe"` | 10 values, see [PaymentStage](./SubscriptionAction.md#paymentstage) | Operation to perform. |
| `planProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Property holding the SubscriptionPlan reference (plan code or plan id). |
| `subscriptionIdProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Property holding the subscription id to operate on. |
| `cancelAtPeriodEndProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Optional property holding a boolean. |

## Constraints

`INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`, `INVALID_PROP_REFER_FORMAT`, `SUBSCRIPTION_ACTION_MISSING_PLAN_PROPERTY`, `SUBSCRIPTION_ACTION_MISSING_SUBSCRIPTION_ID`, `SUBSCRIPTION_ACTION_PLAN_PROPERTY_INHERITED`

Messages and fixes: the full page.

Example, migration and notes: the full page.
