# Blueprint review checklist

This checklist is for reviewing an OpenAPPL blueprint before it is compiled or shipped.
Each item says what to check, why it matters, how to fix it, and the codes the reference
validator uses for the rule. Other validators may use other codes. When you have a
semantic validator, its codes tell you which item a finding belongs to. When you do not,
the item tells you what to look for by reading.

Walk every item over every element it concerns. Look up any option you are unsure of on
its spec page (`../openappl/spec/<Pattern>.md`). The authorization rules behind items 1,
2 and 5 are Part 3, chapter 6; the data rules behind items 3 and 4 are Part 3, chapter 4.

Severity in the tables: **error** means the reference validator refuses the blueprint,
**warning** means it reports a likely mistake and builds, **manual** means no validator
rule covers it and only a reader finds it.

**This file is the card.** It holds the steps and every item of the checklist as rule ids
(`RV<page>.<k>`), one line each. The full items (check, why, fix, codes) are pages in `review/`
next to this file: open one when a finding needs its fix or codes, once per run.

| § | Page | Open it when |
|---|---|---|
| 1 | [`01-owner-and-tenant.md`](review/01-owner-and-tenant.md) | items 1-2: owner fields, tenant flags |
| 2 | [`02-relations-and-values.md`](review/02-relations-and-values.md) | items 3-4: delete actions, value sources |
| 3 | [`03-public-apis.md`](review/03-public-apis.md) | item 5: public APIs, row selectors |
| 4 | [`04-secrets-and-select.md`](review/04-secrets-and-select.md) | items 6-7: credentials, select lists |
| 5 | [`05-enums-and-caller-values.md`](review/05-enums-and-caller-values.md) | items 8-9: enums, server-decided values |
| 6 | [`06-derived-surface.md`](review/06-derived-surface.md) | item 10: what patterns add |
| 7 | [`07-project-and-compiler.md`](review/07-project-and-compiler.md) | items 11-12 and the report |

## The steps

1. Run the semantic validator if you have one; its codes map findings to items.
2. Walk items 1-10 over every element they concern (§1-6), reading spec pages when unsure.
3. After the last service, run the whole-project checks and the refused shapes (§7).
4. Report every finding with severity, JSON path, item and code, why, and fix (§7).

## Rules (id and one line; the page holds the full text)

### 1. Ownership, tenant scope: [`01-owner-and-tenant.md`](review/01-owner-and-tenant.md)

- **RV1.1 Owner field.** A per-user object has exactly one `isOwnerField: true` property with its `sessionParam`.
- **RV1.2 `ownershipCheck`** on every private get, update, delete and list; never on a create or an ownerless object.
- **RV1.3 No owner from the request**: a create never writes the owner from a data clause or a request value.
- **RV1.4 `parentOwnershipChecks`** guard a create under a parent the caller must own.
- **RV1.5 `objectDataIsInTenantLevel`** is written explicitly on every object of a multi-tenant project.
- **RV1.6 `apiInSaasLevel`** only on a real cross-tenant API, which names `crossTenantScopeOf`.

### 2. Relations, required values: [`02-relations-and-values.md`](review/02-relations-and-values.md)

- **RV2.1 `onDeleteAction`** is written; never `setNull` on a required foreign key or relation; the target exists.
- **RV2.2 Choose by the shape of the relation**: part of the parent `doDelete`, independent `restrict` / `doNothing`.
- **RV2.3 One value source** per required property on every create; every required stored parameter is written.
- **RV2.4 `isRequired: true`** on every column that must be filled; no hand-written credential value.
- **RV2.5 Required in some rows only**: `isRequired: false` plus a pure `requirementCheck`.

### 3. Public APIs: [`03-public-apis.md`](review/03-public-apis.md)

- **RV3.1 `loginRequired: false`** carries no role, permission or ownership gate: they guard nobody.
- **RV3.2 Public reads** have a where clause limiting them to public rows.
- **RV3.3 Public writes** are intended and their abuse limits designed; public geo and views limited.
- **RV3.4 Row selector**: every update and delete names its row (`:id` or `selectBy`).

### 4. Secrets, select clauses: [`04-secrets-and-select.md`](review/04-secrets-and-select.md)

- **RV4.1 reference**, never the value: `$ENV:<NAME>` or `ENTER_CREDENTIAL` for every credential.
- **RV4.2 Library code** reads secrets through the generated configuration, never `process.env.SECRET*`.
- **RV4.3 super-admin password** is an environment reference or a change-me placeholder, never the default.
- **RV4.4 Secret properties** are `hashed` or `isSecret` and never back in responses, joins or filters.
- **RV4.5 Owner-checked writes** declare `selectProperties`.

### 5. Enums, caller values: [`05-enums-and-caller-values.md`](review/05-enums-and-caller-values.md)

- **RV5.1 `enumOptions`**: at least one, one casing, no near-duplicates; MScript compares only with options.
- **RV5.2 Required enum default** is a literal option, or every create writes it.
- **RV5.3 Values the caller should not choose** (prices, statuses, owner / tenant ids, counters) are computed server side.
- **RV5.4 The built-in user APIs** need `builtInApiChecks` (400 / 422) for a field one flow sets.

### 6. Derived surface: [`06-derived-surface.md`](review/06-derived-surface.md)

- **RV6.1 No name collision** with what a pattern adds; no declared `sys_` object.
- **RV6.2 Implicit routes** a pattern adds are acceptable for the product.
- **RV6.3 `publishDbEvents: false`** on objects whose changes must not leave; every topic has a consumer.

### 7. Whole project, refused shapes, report: [`07-project-and-compiler.md`](review/07-project-and-compiler.md)

- **RV7.1 Whole-project checks** after the last service: producers, wired DataViews, references, modules, providers.
- **RV7.2 the findings are all read**: each warning fixed or recorded in the ledger.
- **RV7.3 Shapes a compiler refuses to build** are fixed in the blueprint, never retried with validation skipped.
- **RV7.4 A finding without a path is not a finding**; say when the review was done by reading.
