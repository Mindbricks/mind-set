# How-to: a recurring pass, page 3: activation order, the lifecycle hooks

One section page of the subscription how-to. The card [`../howto-subscription.md`](../howto-subscription.md) holds the steps and one line
per rule (ids `HS3.<k>` for this page); this page holds the full text. Read it when a step or a
rule of the card sends you here, once per run. "Section N" in the text names a section of the
former single file; the card's section table says which page holds it.

## 4. Activation order - the two-stage recipe transfers

`howto-payment-flow.md` section 4 explains why hooks come last, and it
transfers to subscriptions unchanged: `lifecycleHooks` are statically
checked for every `API.<name>` they call (`INTERNAL_API_NOT_FOUND` /
`INTERNAL_API_NO_CONTROLLER` while the hook-target API does not exist). So:

1. Write the domain objects, the ledger, and the
   `objectSettings.subscription` block **without** `lifecycleHooks`
   (an edit of `blueprint.json` at `.../<object>/objectSettings`).
2. Author the hook-target APIs (internal, fully parametric, idempotent:
   `howto-payment-flow.md` section 5) and the wrapper APIs of section 6.
3. Merge `lifecycleHooks` into `objectSettings.subscription.configuration`
   LAST, then validate.

## 5. The lifecycle hooks - what to grant, and when

Subscription triggers: `afterSubscriptionCreated`,
`afterSubscriptionRenewed`, `afterSubscriptionPaymentFailed`,
`afterSubscriptionPastDue`, `afterSubscriptionCanceled`. A hook script sees
`event`, `resource` (the normalized subscription) and `subscription` (the
`sys_<X>Subscription` journal row); there is no session and no request, so
the hook calls an internal API with every value passed explicitly
(`await API.grantPeriodAllowance({ memberId: ..., idempotencyKey: ... })`).
A failing hook does not roll back the state change: it is logged as
`PaymentLifecycleHookFailed`. Derive the idempotency key from the business
fact (`sub:<providerSubscriptionId>:<periodStart>`), never from an attempt
counter, because the dispatcher can replay an event.

- On iyzico, `afterSubscriptionCreated` fires for an ACTIVE confirmation.
  Its subscribe answers `pending_provider` (the buyer
  pays on the hosted form, `howto-payment-flow.md` section 1). The hook runs
  when the return route confirms it, not at the subscribe call, and a
  return that reports another status (`trialing`, `past_due`) runs NO
  created hook: grant nothing for it, and decide in the spec what a trial
  gets. Grant the FIRST period's allowance here, or a new member
  has zero until the first renewal.
  On Stripe, `afterSubscriptionCreated` alone is NOT proof of payment:
  an `incomplete` first payment reads `past_due`. Grant only when the journal
  is `active`, via `afterInvoicePaid` / `afterSubscriptionRenewed`; keep the
  same period idempotency key across the eligible hook paths.
- `afterSubscriptionRenewed` grants each following period's allowance.
- `afterSubscriptionCanceled` / `afterSubscriptionPastDue` revoke or freeze
  it.
