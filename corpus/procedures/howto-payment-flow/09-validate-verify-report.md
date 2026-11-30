# How-to: the payment flow, page 9: validate, verify, report

One section page of the payment-flow how-to. The card [`../howto-payment-flow.md`](../howto-payment-flow.md) holds the steps and one line
per rule (ids `HP9.<k>` for this page); this page holds the full text. Read it when a step or a
rule of the card sends you here, once per run. "Section N" in the text names a section of the
former single file; the card's section table says which page holds it.

## 9. Validate

**Design-time gate.** `mindset validate blueprint.json` for the structure,
then the semantic validation of an OpenAPPL validation tool or compiler when
one is available, at zero errors (say plainly when only the structural check
ran); expected warnings on the pilot: `PAYMENT_LIFECYCLE_HOOK_NOT_LOWERED` x3
and `CART_ACTION_ON_NON_CART_OBJECT` x1 - both deliberate. Then check the
derived routes (`openappl/compiler/05-business-apis.md`, section 5.3): no two
APIs resolve to the same `(METHOD, routePath)`, the disabled cart routes are
absent, the payment routes present. Errors you may meet and their one
fix: `PAYMENT_NOT_CONFIGURED` (stage order, section 4);
`INTERNAL_API_NOT_FOUND` (hooks merged before their APIs, or a case
variant of the name); `API_ONNOTFOUND_TRANSPORT_UNSUPPORTED`
(`throw404`); a missing `description` on a `ValidationAction`;
`UPDATE_WRITES_NOTHING` (`contractOnly`); `STALE_ALIAS_READ_AFTER_MAIN_UPDATE`
(pre-capture into context); `FETCH_MATCH_VALUE_WITHOUT_LOCAL_KEY`
(a `FetchObjectAction` / `FetchStatsAction` with `matchValue` but no
`localKey`).


**Card-data rule (fw #4474).** Never send real card data — not to the
auth service's `paymentmethods` route, not in `paymentUserParams`, not in
a fixture. A mock provider settles without a card; where a
`paymentMethodId` is needed use a provider TEST token, never a PAN. The
auth service's `paymentmethods` route refuses a `cardInfo` that carries a
card number or a security code (400 `RawCardDataCantBeStored`, #4474): it
stores tokens only. Saving a card is the generated payment service's
`POST /v1/payment-methods/add` (do not hand-add one): a token as
`paymentMethodId`, or on a provider that tokenizes server-side (iyzico) the
card as `cardInfo`, which the route hands to the provider and persists as
token + descriptors. `customerId` may be omitted there: the route resolves
the caller's own provider customer, creating it on first use (#6345).


## 10. Report

The lane report names: the objects and APIs written against the spec
inventory (machine diff), the two-stage activation as executed, every
deviation from the spec with its reason (the orientation fix, the
Redis-first substitution, `throw404`, the static messages, the missing
idempotency key, the hook-argument corrections), the validator's final
error/warning counts with each warning judged (and which validation ran),
and the derived-route check.
