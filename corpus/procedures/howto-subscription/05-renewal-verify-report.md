# How-to: a recurring pass, page 5: renewal, validate and verify, report

One section page of the subscription how-to. The card [`../howto-subscription.md`](../howto-subscription.md) holds the steps and one line
per rule (ids `HS5.<k>` for this page); this page holds the full text. Read it when a step or a
rule of the card sends you here, once per run. "Section N" in the text names a section of the
former single file; the card's section table says which page holds it.

## 7. Renewal versus charging

For a HOSTED provider the provider owns the billing cycle: it charges the
member, then tells the service by webhook, and the subscription machine
advances the journal and fires `afterSubscriptionRenewed`. A `renewDue*`
cron you author **refreshes the allowance; it never charges**. Two
consequences the pilot learned:

- A spec that "earns quota on renewal only" leaves every NEW member with
  zero until the first renewal: grant the first period in
  the provider's eligible lifecycle hook (section 5).
- The cron is a safety net for a missed webhook, not the source of truth:
  make it idempotent on the same period key the hook uses, so a hook and the
  cron cannot grant twice.

For a TOKENIZED provider (Adyen) the framework's recharge scheduler charges
the stored method each cycle and records the charge on the payment ticket;
the dunning fields of `SubscriptionConfig` apply there, and the lifecycle
hooks fire the same way.

## 8. Validate

Validate the blueprint after every module you touched: `mindset validate
blueprint.json` for the structure, then the semantic validation of an
OpenAPPL validation tool or compiler when one is available (it reports
`INTERNAL_API_NOT_FOUND` / `INTERNAL_API_NO_CONTROLLER` for a hook whose
target API is missing). Say plainly when only the structural check ran.

## 9. Report

Report the plan codes seeded, the status mapping decision of section 2, the
allowance policy (roll over or lapse), which validation ran and its result,
and every deviation from the spec.
