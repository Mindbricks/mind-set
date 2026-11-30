# How-to: a recurring pass, page 1: what you author, the binding vocabulary

One section page of the subscription how-to. The card [`../howto-subscription.md`](../howto-subscription.md) holds the steps and one line
per rule (ids `HS1.<k>` for this page); this page holds the full text. Read it when a step or a
rule of the card sends you here, once per run. "Section N" in the text names a section of the
former single file; the card's section table says which page holds it.

**Task shape.** The spec (`service-spec-<serviceName>`) describes a pass or
membership that recurs: a member picks a plan, pays on the provider's
billing cycle, is granted an allowance (visits, credits, seats) for each
period, spends it, and may cancel. You author ONE service that carries the
domain plan and subscription objects, opts the subscription object into
`subscription`, and wires the lifecycle into a quota ledger, then you
validate the blueprint before reporting.

**Prerequisites.** A payment provider declared in the project settings whose
capabilities include `supportsSubscriptions`; you reference it by its
`name`. Read `blueprint-authoring.md` first.

**Read `SubscriptionConfig` from the right side.** Its field docs are
written from the TOKENIZED-provider viewpoint (Adyen-style: the framework's
recharge scheduler charges a stored method each cycle, hence
`maxDunningAttempts`, `dunningExhaustedState`, `storePaymentMethod`). A
recurring pass on a HOSTED provider (iyzico, Stripe, Paddle, PayPal: the
provider owns the billing cycle) uses `providerName`, `planProperty`,
`customerProperty`, `statusProperty`, `trialDaysProperty`,
`cancelAtPeriodEndProperty`, `lifecycleHooks` and, when the injected
routes need a role gate, `checkRoles` / `routeAccess`. Leave the dunning
fields unset on a hosted provider: they are ignored there.
`storePaymentMethod` is an optional opt-in on hosted providers too: Stripe
and iyzico use it while enrolling a method, and EVERY provider uses it as
the retention gate for the webhook method mirror. Leave it off unless the
spec calls for retaining the buyer's payment method; read the
`SubscriptionConfig.storePaymentMethod` description of its pattern page
(`openappl/spec/SubscriptionConfig.md`) for the provider path.

---


## 1. What you author vs what the pattern emits

| You author | The pattern emits (never hand-add) |
|---|---|
| The domain plan object (`membershipPlan`: code, name, price, allowance per period) and its seed rows | `sys_<X>SubscriptionPlan` (the PROVIDER plan catalog, one row per `(code, providerName)`), `sys_<X>Subscription` (the subscription journal), `sys_<X>SubscriptionInvoice`, `sys_paymentEvent` |
| The domain subscription object (`memberSubscription`: member, `planCode`, a provider-vocabulary status column, period dates) with `objectSettings.subscription` | `POST /v1/subscribe<x>/:orderId`, `DELETE /v1/<x>subscription/:subscriptionId`, `PATCH /v1/<x>subscription/:subscriptionId`, the webhook route `POST /v1/payments/webhook/:providerName`, `POST /v1/payments/admin/plans/provision`, `GET /v1/payments/mock-status` |
| `seedData` rows for the plan catalog (section 3) | The provisioning sweep that writes `providerPlanId` back |
| The internal hook APIs and the `lifecycleHooks` (section 5) | The subscription state machine, the webhook verification, the event dispatcher |
| `ledgerSettings` on the allowance owner and the wrapper APIs that spend it (section 6) | The ledger tables and the internal `API.<earn|consume|...>` calls |
| A cron-triggered business API that refreshes the allowance (section 7) | Nothing: the framework does not grant quota |

Alternative to the injected routes: a designer-authored Business API with a
`SubscriptionAction` (`stage: "subscribe"`) when the subscribe must also
create the domain row in the same call. Its `planProperty` is read as in
section 2; set it on the action itself unless the target generator is
nodejs (the inherited fallback is not universal; the ontology says which).

## 2. The binding vocabulary - two traps

`objectSettings.subscription` is `{ "objectIsSubscriptionObject": true,
"configuration": { ... } }` at
`services/<name>/dataObjects/<object>/objectSettings`.

| Binding | Bind it to | The trap |
|---|---|---|
| `planProperty` | a String column that holds the plan **code** (`"pro-monthly"`) | NOT a foreign key to your domain plan table. The subscribe stage resolves the reference against the generated `sys_<X>SubscriptionPlan` catalog, scoped to the bound provider, trying the row `code`, then `providerPlanId`, then the catalog row id. A domain plan row's id matches none of them: the subscribe is refused `409 SUBSCRIPTION_PLAN_NOT_FOUND` ("matches no sys_<X>SubscriptionPlan row for provider ..."). Store the code on the subscription (and keep it as the domain plan's natural key). |
| `statusProperty` | a **dedicated String column** for the provider-status mirror | Keep it separate from the domain status. The framework mirrors `trialing`, `active`, `past_due`, `paused`, `canceled`, `expired` after a journal status change and before lifecycle hooks (webhooks and tokenized recharges); framework-owned `pending_provider` and `provider_failed` are never mirrored. An Enum receives only matching options, so a domain enum such as `pending\|paid\|failed` receives no provider status. The journal has all eight states and stays authoritative: gate entitlement on its `active` state, or on `trialing` only when the spec grants a trial, and treat the mirror as a read model. |
| `customerProperty` | the owner/member column | Declarative on the raw route (the body carries `providerCustomerId`). |
| `trialDaysProperty` / `cancelAtPeriodEndProperty` | optional Integer / Boolean columns | Declarative: they set the initial `trialing` state / the cancel mode. |

A subscription spec's "status" words usually mix both vocabularies. Decide
the mapping once and write it down in the blueprint description: for
example, domain `active` = provider `active` or `trialing`; domain `lapsed`
= `past_due`, `paused`, `canceled`, `expired`.
