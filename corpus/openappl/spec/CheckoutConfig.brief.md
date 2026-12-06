# CheckoutConfig (brief)

**Level:** `subsection` · **Family:** [ObjectSettings](../ontology/families.md#objectsettings) (domain `DataObject`)

Full page: [CheckoutConfig.md](./CheckoutConfig.md) · Ontology: [CheckoutConfig in Part 1](../ontology/CheckoutConfig.md)

Configuration for provider-neutral one-time payments.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `providerName` | `String` | no |  |  | Name of the configured PaymentProvider that handles this object's payments. |
| `orderName` | `String` | yes |  |  | Display name of the order as it appears in provider dashboards and receipts. |
| `orderIdProperty` | [`PropRefer`](./PropRefer.brief.md) | yes |  |  | The property name that holds the order's unique identifier. |
| `amountProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | The property name that holds the order amount for payment. |
| `currencyProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | The property name that holds the currency for the order. |
| `currencyStaticValue` | `String` | no |  |  | The static currency value for the order. |
| `orderStatusProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | The field name in the data object that holds the current order status. |
| `orderStatusUpdateDateProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | The field name that records the timestamp of the last order status update. |
| `orderOwnerIdProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | The property name that holds the ID of the user who owns the order. |
| `description` | [`MScript`](./MScript.brief.md) | no |  |  | MScript expression for the order description, shown in provider dashboards and receipts. |
| `mapPaymentResultToOrderStatus` | [`PaymentResultMap`](./PaymentResultMap.brief.md) | no |  |  | Declares how payment lifecycle outcomes (started, success, failed, canceled) map to internal order status values via MScript expressions. |
| `orderItemRelation` | [`StripeOrderItemRelation`](./StripeOrderItemRelation.brief.md) | no |  |  | Declares the local relation between this order and its order-item object (see StripeOrderItemRelation). |
| `lifecycleHooks` | [`LifecycleHook`](./LifecycleHook.brief.md)[] | no |  |  | Designer-authored MScript handlers fired by the payment dispatcher when the state machine advances. |
| `onPaymentError` | `OnPaymentError` | no |  | `continueRoute`, `throwError` | Determines the system's behavior if a payment error occurs. |
| `idempotencyStrategy` | `IdempotencyStrategy` | no | `"framework"` | `framework`, `adapter` | How idempotency keys are generated for retryable provider calls. `framework` (default) — the framework generates a UUIDv4 per intent and stamps it onto |
| `publishLifecycleEvents` | `Boolean` | no | `false` |  | Opt-in (default false; only a literal `true` on an ACTIVE checkout block counts) that makes the generated payment layer publish this object's normalized PAYMENT |
| `storePaymentMethod` | `Boolean` | no | `false` |  | An EXPLICIT opt-in (default false; only a literal `true` on an ACTIVE checkout block counts) to store the buyer's payment method while paying on this order |
| `billingModel` | `BillingModel` | no |  | `reseller`, `intermediary` | OBJECT-level billing model of this checkout object (docs/ADR-billing-model-reseller-intermediary.md). `reseller` (al-sat): the PLATFORM is seller of record — it |
| `checkRoles` | `String`[] | no |  |  | Roles required on the INJECTED checkout payment routes of this object - PATCH /v1/start<x>payment/:orderId, PATCH /v1/refresh<x>payment/:orderId, PATCH |
| `routeAccess` | `CheckoutRouteAccess` | no |  | `inherit`, `open` | What to do when checkRoles is empty. `inherit` (the default: an UNSET routeAccess means inherit) derives the injected routes' role gate from this object's |
| `refundRouteAccess` | `CheckoutRefundRouteAccess` | no | `"operator"` | `operator`, `inherit`, `disabled` | Who may call the injected refund route POST /v1/<x>refundpayment/:orderId (see CheckoutRefundRouteAccess). `operator` (the DEFAULT: an unset value means |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`, `INVALID_PROP_REFER_FORMAT`, `DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
