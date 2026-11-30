# SubscriptionConfig (brief)

**Level:** `subsection` · **Family:** [ObjectSettings](../ontology/families.md#objectsettings) (domain `DataObject`)

Full page: [SubscriptionConfig.md](./SubscriptionConfig.md) · Ontology: [SubscriptionConfig in Part 1](../ontology/SubscriptionConfig.md)

Configuration for recurring subscriptions on a DataObject.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `providerName` | `String` | no |  |  | Name of the configured PaymentProvider that handles subscriptions for this object. |
| `planProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Property on this object that holds the SubscriptionPlan reference — the plan `code`, the `providerPlanId`, or the plan row id. |
| `customerProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Property on this object that holds the customer / owner reference. |
| `trialDaysProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Declared property binding for a trial length in days on this object. |
| `cancelAtPeriodEndProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Optional property holding a boolean that, when true on subscription create or update, schedules cancellation at the end of the current period rather than |
| `statusProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Optional property on this object that mirrors the subscription status (`trialing \| active \| past_due \| paused \| canceled \| expired`). |
| `lifecycleHooks` | [`LifecycleHook`](./LifecycleHook.brief.md)[] | no |  |  | Designer-authored MScript handlers fired on subscription lifecycle events (afterSubscriptionRenewed, afterSubscriptionCanceled, afterSubscriptionPastDue, etc.). |
| `maxDunningAttempts` | `Integer` | no | `4` |  | Tokenized providers only (subscriptionSemantics 'tokenized', e.g. Adyen), where the framework's recharge scheduler owns the billing cycle: the maximum number |
| `dunningExhaustedState` | `DunningExhaustedState` | no | `"cancel"` | `cancel`, `pastDue` | Tokenized providers only: what the recharge scheduler does with a subscription whose refused recharges reached `maxDunningAttempts`. `cancel` (default) ends it |
| `storePaymentMethod` | `Boolean` | no | `false` |  | An EXPLICIT opt-in (default false) to store the buyer's payment method while paying: Adyen enrols it for recharges, Stripe attaches it, iyzico's hosted form |
| `checkRoles` | `String`[] | no |  |  | Roles required on the INJECTED subscription lifecycle routes of this object - POST /v1/subscribe<x>/:orderId, DELETE /v1/<x>subscription/:subscriptionId |
| `routeAccess` | `SubscriptionRouteAccess` | no | `"inherit"` | `inherit`, `open` | What to do when checkRoles is empty: `inherit` (the default) derives the injected routes' role gate from this object's authored apis, `open` emits no role gate |
| `publishLifecycleEvents` | `Boolean` | no | `false` |  | Opt-in (default false; only a literal `true` on an ACTIVE subscription block counts) that makes the generated payment layer publish this object's normalized |
| `subscribeRoles` | `String`[] | no |  |  | Roles required on the injected subscribe route of this object, POST /v1/subscribe<x>/:orderId, and on that route only. |
| `changeRoles` | `String`[] | no |  |  | Roles required on the injected CHANGE routes of this object: the re-price route `PATCH /v1/<x>subscription/:subscriptionId` and, on a tokenized iyzico |
| `cancelRoles` | `String`[] | no |  |  | Roles required on the injected cancel route of this object, DELETE /v1/<x>subscription/:subscriptionId, and on that route only. |
| `nonOperatorReprice` | `Boolean` | no | `null` |  | May a caller who passes the PATCH /v1/<x>subscription/:subscriptionId gate but is NOT a platform payment operator change the plan (send a providerPlanId)? |
| `nonOperatorImmediateCancel` | `Boolean` | no | `null` |  | May a caller who passes the DELETE /v1/<x>subscription/:subscriptionId gate but is NOT a platform payment operator cancel immediately (`?when=immediately`)? |

## Constraints

`INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`, `INVALID_PROP_REFER_FORMAT`, `DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
