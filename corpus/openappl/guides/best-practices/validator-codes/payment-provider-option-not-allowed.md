---
title: PAYMENT_PROVIDER_OPTION_NOT_ALLOWED
code: PAYMENT_PROVIDER_OPTION_NOT_ALLOWED
severity: error
summary: a literal providerOptions key that the payment adapter refuses before calling the provider
---

# `PAYMENT_PROVIDER_OPTION_NOT_ALLOWED`

Severity: **error**. A literal providerOptions key that the payment adapter refuses before calling the provider.

## What it means

A start (or simple) `PaymentAction` forwards the caller-supplied `providerOptions` to the payment
adapter, which checks every key against its allow-list **before** the provider is called: a
money-routing key is refused with `400 PAYMENT_ROUTING_FIELD_FORBIDDEN`, any other key that is neither
a provider extra nor framework-owned with `400 PAYMENT_PROVIDER_OPTION_NOT_ALLOWED`. The API fixes the
options in the blueprint: the `transform` or the `defaultValue` of its `providerOptions` request
parameter (or the `providerOptions` key of a `paymentUserParams` literal) is an object with such a key.
The payment route therefore fails every payment it starts with that value: always for a `transform`,
whenever the caller sends nothing for a `defaultValue`. The accepted keys per provider are listed in
[Payment providers](../../providers/payment/stripe.md#caller-provider-options); the check runs for the
providers listed there.

The same code is the runtime's answer when a caller sends a refused key.

## How to fix

- Remove the refused key from the literal. A hosted-checkout option the adapter does not accept (a
  page locale, for example) is not a caller option: it belongs in the provider's own dashboard
  settings, or is not available through this route.
- Or remove the `transform` / `defaultValue` and let the caller send accepted options.

## When it may stay

Never: the request is refused deterministically.

See also the [index of validator codes](./index.md) and [Rules the validator enforces](../validator-rules.md).
