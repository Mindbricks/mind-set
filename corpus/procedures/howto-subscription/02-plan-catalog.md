# How-to: a recurring pass, page 2: the plan catalog

One section page of the subscription how-to. The card [`../howto-subscription.md`](../howto-subscription.md) holds the steps and one line
per rule (ids `HS2.<k>` for this page); this page holds the full text. Read it when a step or a
rule of the card sends you here, once per run. "Section N" in the text names a section of the
former single file; the card's section table says which page holds it.

## 3. The plan catalog - declare, seed, provision

A subscribe resolves its plan ONLY against `sys_<X>SubscriptionPlan`. That
table starts EMPTY, and the domain plan rows you authored are a different
table, so a first subscribe on a fresh deployment answers `409
SUBSCRIPTION_PLAN_NOT_FOUND`. The catalog is filled in two steps:

1. **Declare the design-time fields through the service's `seedData`**
   (the optional `seedData` chapter of the service, see
   `blueprint-authoring.md`). Match on the pair, never on `code` alone:

```json
{ "seedData": [ {
  "seedBasics": { "dataObject": "sys_memberSubscriptionSubscriptionPlan",
                  "matchBy": ["code", "providerName"], "insertOnly": [] },
  "values": [
    { "name": "code",         "value": "'pro-monthly'" },
    { "name": "providerName", "value": "'iyzicoPayments'" },
    { "name": "name",         "value": "'Pro (monthly)'" },
    { "name": "amount",       "value": "199" },
    { "name": "currency",     "value": "'TRY'" },
    { "name": "interval",     "value": "'month'" }
  ] } ] }
```

   The sys object's name is `sys_<objectName>SubscriptionPlan`, built from
   the subscription object's name as written in the blueprint (an object
   `memberSubscription` gets `sys_memberSubscriptionSubscriptionPlan`). Seed ONLY design-time fields (`code`, `providerName`,
   `name`, `amount`, `currency`, `interval`, `intervalCount`, `trialDays`).
   **Never seed `providerPlanId`**: only the provider can produce it, it
   differs per environment, and the seed writers drop it anyway. Seeds are
   applied at service start, so a seed change needs a rebuild/redeploy of
   the service before it is visible.
2. **Provision once per environment**: `POST /<service>-api/v1/payments/admin/plans/provision`
   as a PLATFORM operator (`superAdmin`, `admin` or `saasAdmin`; the whole
   `/v1/payments/admin/*` console is platform-scoped). For every catalog row
   with no `providerPlanId` it calls the provider's `createPlan` and writes
   the id back. It answers `200` with a per-catalog report
   (`catalogs[]` with `provisioned`, `adopted`, `reclaimed`, `skipped`,
   `failed`, and `totals`), even when single rows failed. On a mock payment
   transport it provisions mock plan ids; no credentials are needed.

**Read the report, do not trust the 200.** Check `rowsExamined` at the top
level and in each `catalogs[]` entry. `rowsExamined: 0` means the sweep found
NO ROWS; the top-level `hint` and each empty catalog's `hint` explain how to
seed it (step 1 not applied, wrong `dataObject` name, or the service was not
redeployed after the seed change). It is not provisioning success. The refusal order of a
subscribe is: `400 SUBSCRIPTION_PLAN_REQUIRED` (the bound column is empty)
-> `409 SUBSCRIPTION_PLAN_NOT_FOUND` (no catalog row: seed it) -> `409
SUBSCRIPTION_PLAN_NOT_PROVISIONED` (row exists, no provider id: provision
it). Each names the plan reference.
