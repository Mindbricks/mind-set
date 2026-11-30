# How-to: a recurring pass - subscription, plan catalog, quota ledger

Harness-agnostic. The second pattern how-to, written in the shape of
`howto-payment-flow.md` (read its sections 4 to 6 first: the two-stage
activation and the lifecycle-hook rules apply unchanged). The catalog says
WHICH pattern (`subscription`, `ledgerSettings`); `blueprint-authoring.md`
says how to write any service; this document says how a recurring pass is
ASSEMBLED and VERIFIED so the first build validates and the first subscribe
works without discovering the contract by dry run. Every claim below was
checked against the pattern ontology (`Subscription`, `SubscriptionConfig`,
`SubscriptionAction`, `LifecycleHook`, `PaymentLifecycleTrigger`,
`LedgerConfig`, `LedgerGeneratedApis`, `LedgerApiBinding`) and against the
emitted code (`SubscriptionAction`, the admin router, the subscription
machine). The pattern pages (`openappl/spec/<Pattern>.md`) outrank this
document.

---

**This file is the card**: the steps and every rule as an id (`HS<page>.<k>`) and one line; the
full text is a page of its own in `howto-subscription/`. Read the card once; open a page when a
step or a rule needs its detail, once per run, never all up front.

| § | Page | Open it when |
|---|---|---|
| 1 | [`01-author-and-bindings.md`](howto-subscription/01-author-and-bindings.md) | task, prerequisites, the inventory, the bindings |
| 2 | [`02-plan-catalog.md`](howto-subscription/02-plan-catalog.md) | seeding and provisioning plans |
| 3 | [`03-activation-and-hooks.md`](howto-subscription/03-activation-and-hooks.md) | activation order, `lifecycleHooks` |
| 4 | [`04-quota-ledger.md`](howto-subscription/04-quota-ledger.md) | the allowance ledger, wrapper APIs |
| 5 | [`05-renewal-verify-report.md`](howto-subscription/05-renewal-verify-report.md) | renewal, validation, the report |

## The steps

1. **Inventory and bindings** (§1); the status mapping decided once.
2. **Seed the plan catalog** (§2).
3. **Stage 1**: objects, ledger and the subscription block WITHOUT hooks (§3, §4).
4. **The hook-target and wrapper APIs** (§3, §4), then merge `lifecycleHooks` LAST (§3).
5. **The renewal cron refreshes, never charges** (§5).
6. **Validate** (§5), and report.

## Rules (id and one line; the page holds the full text)

### 1. Author vs emit, bindings: [`01-author-and-bindings.md`](howto-subscription/01-author-and-bindings.md)

- **HS1.1 Task shape.** ONE service: plan and subscription objects, `subscription`, a quota ledger.
- **HS1.2 Prerequisites.** A provider with `supportsSubscriptions`, referenced by its `name`.
- **HS1.3 Read `SubscriptionConfig` from the right side**: dunning fields unset on a hosted provider.
- **HS1.4 The pattern emits** the plan catalog, journal, routes and state machine; never hand-add them.
- **HS1.5 `planProperty`** holds the plan **code**, never a foreign key.
- **HS1.6 `statusProperty`** is a dedicated String mirror; gate entitlement on the journal.

### 2. The plan catalog: [`02-plan-catalog.md`](howto-subscription/02-plan-catalog.md)

- **HS2.1 Declare the design-time fields through the service's `seedData`**, matched on `code` + `providerName`.
- **HS2.2 Never seed `providerPlanId`.**
- **HS2.3 Provision once per environment** as a PLATFORM operator.
- **HS2.4 Read the report, do not trust the 200**: `rowsExamined: 0` found no rows.

### 3. Activation and hooks: [`03-activation-and-hooks.md`](howto-subscription/03-activation-and-hooks.md)

- **HS3.1 Activation order**: the block without hooks, then the APIs, then `lifecycleHooks` LAST.
- **HS3.2 A failing hook does not roll back the state change**; key idempotency on the business fact.
- **HS3.3 First period**: granted by the eligible created hook (iyzico ACTIVE; Stripe only when `active`).
- **HS3.4 Renewed and canceled hooks** grant the next period or revoke and freeze it.

### 4. Quota and the ledger: [`04-quota-ledger.md`](howto-subscription/04-quota-ledger.md)

- **HS4.1 A quota is a `ledgerSettings` balance**; mutations stay internal-call only.
- **HS4.2 Tenant session**: on nodejs and rust pass `{ session: this.session }`; the wrapper enforces access.
- **HS4.3 `idempotencyKey` is REQUIRED** on `earn`, `consume`, `reserve`.
- **HS4.4 Zeroing an allowance** is a `consume`; `adjust` is off by default.
- **HS4.5 Expiry of unused lots** is the ledger's own `expiry` section.

### 5. Renewal, verify, report: [`05-renewal-verify-report.md`](howto-subscription/05-renewal-verify-report.md)

- **HS5.1 The cron refreshes the allowance; it never charges**, and shares the hook's period key.
- **HS5.2 A TOKENIZED provider** is charged by the recharge scheduler; dunning applies there.
- **HS5.3 Validate** the structure, then the semantic validation; say which ran.
- **HS5.4 Report** the plan codes, the status mapping, the allowance policy and every deviation.
