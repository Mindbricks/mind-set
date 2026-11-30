# Project settings and providers

How to turn the design document `project-basic-setup` into the project-level part of a
blueprint: `projectSettings`, the roles and tenancy of `authentication`, and the provider
entries. It is the first block of authoring. It runs before any service is written,
because the patterns of the services validate against what it declares.

Use it with `../procedures/blueprint-authoring.md` (section 4 orders the writes), and
read [Secrets in a blueprint](../openappl/guides/blueprint/secrets.md) before you write
any credential value.

**This file is the card.** It holds the steps and every rule of the block as an id
(`PS<page>.<k>`), one line each. The full text (the mapping tables, the provider family table,
the ambiguity table) is in pages in `project-settings/` next to this file: open one when a step
or a rule needs its detail, once per run.

| § | Page | Open it when |
|---|---|---|
| 1 | [`01-classify-and-paths.md`](project-settings/01-classify-and-paths.md) | you read what is there, or map a document field |
| 2 | [`02-providers.md`](project-settings/02-providers.md) | you write a provider entry, a mailbox or a scoped key |
| 3 | [`03-hold-and-order.md`](project-settings/03-hold-and-order.md) | before you release the service lane |
| 4 | [`04-verification.md`](project-settings/04-verification.md) | you diff, hand back placeholders and report |

## The steps

1. Classify each family the spec requires as absent, matching or diverging (§1).
2. Settings: one small write each, validated, then the next (§1).
3. Providers: the needs inventory, then one write per family (§2).
4. The hold check: every needed family exists before any service is written (§3).
5. Completeness diff, placeholder hand-back and the report (§4).

## Rules (id and one line; the page holds the full text)

### 1. Classify, paths: [`01-classify-and-paths.md`](project-settings/01-classify-and-paths.md)

- **PS1.1 read** what is there first: ABSENT author it, matching **adopt** it, diverging **stop** and ask the user.
- **PS1.2 Adoption is not approval.** Report what you adopted and that you did not author it.
- **PS1.3 The super-admin password** rides the `authentication` read: read narrow, never copy the chapter.
- **PS1.4 Three of the five flags** (`hasNotifications`, `hasBff`, `hasAgentHub`) gate steps; `expectedTraffic` is no field.
- **PS1.5 `tenantName`** is written in the same write as `useMultiTenantFeature: true`.
- **PS1.6 custom roles only** in `roleItems`; the built-in roles are never authored.
- **PS1.7 Merge, never replace.** A whole array replaces what someone else authored.

### 2. Providers: [`02-providers.md`](project-settings/02-providers.md)

- **PS2.1 needs inventory** first: one row per provider bullet, with its section 1 class.
- **PS2.2 Where each family lives**: read the table, never derive a path (`mailAccounts`, `bigLoadStores`).
- **PS2.3 There is no chat family.** A chat surface names a WhatsApp or Telegram notification provider.
- **PS2.4 Never write a key name from memory**: the keys are on the provider spec pages.
- **PS2.5 one array per family**; `configuration` is named items; each entry has a stable `name`.
- **PS2.6 The default provider name is a reference** (`default*ProviderName`): the entry's `name` or absent, never a placeholder.
- **PS2.7 Two mail surfaces, never interchangeable**: outbound `notificationProviders`, mailbox `mailAccounts`.
- **PS2.8 `ownerScope`** makes a customer's mailbox a template; the project's own has an `address`.
- **PS2.9 The failure mode, named: nothing is red.** A green send is never proof that mail arrived.
- **PS2.10 Whose credential is it?** `credentialScopes`, mail templates or credential sets; never a key column.
- **PS2.11 Ambiguities, resolved in place** by the table: tiers, missing brands, dropped bullets, rulings.

### 3. Hold, order: [`03-hold-and-order.md`](project-settings/03-hold-and-order.md)

- **PS3.1 The hold rule**: no service authoring until every provider family the specs refer to exists.
- **PS3.2 A family that is needed but unbound** goes to the user before authoring starts.
- **PS3.3 Order of work**: settings, providers, the hold check, completeness.

### 4. Verification: [`04-verification.md`](project-settings/04-verification.md)

- **PS4.1 Machine completeness: never claim, always diff.** Bound, skipped or reported unbound; no fourth.
- **PS4.2 A bound row carries its authorship**: bound by you, or adopted.
- **PS4.3 Hand the placeholders back before the services are written**; never collect a secret yourself.
- **PS4.4 Report**: settings, providers authored, adopted, diverging, unbound, deferred, assumptions.
