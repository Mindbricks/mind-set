# Notifications module authoring — core procedure

Harness-agnostic. Every step names the blueprint path it reads or edits. Extracted
from the Ada corpus (#4400); provenance and translation notes in
`../README.md`. Companion to `blueprint-authoring.md` — its tool semantics
(section 3), authoring loop (section 9), MScript descriptor rule, and
result discipline apply here unchanged. This guide covers only what is
DIFFERENT about the notifications module.

**Task shape.** You are given the project's `notification-definitions`
(the design document `design/notification-definitions.md`, written in the design phase) and the current
blueprint state. You wire the `notificationService` module — one
event-notification per definition — binding payload views to the live
`bffService` DataViews, validate clean, and prove completeness against the
spec.

**Lifecycle position: Phase 4, AFTER the BFF module is authored and
built** (`project-lifecycle.md`) — payload views reference DataView shapes,
so the views must exist before this task binds to them. Gated by
`hasNotifications` in `project-basic-setup`. Unlike the old
parallel-apply regime, you verify `dataViewName` references against the
LIVE `bffService/dataViews` state, not against a plan document.

---

**This file is the card.** It holds the steps and every rule as an id (`NB<page>.<k>`) and one
line; the full text is in the pages of `notifications-blueprint/` next to this file. Read the
card once; open a page when a step or a rule needs its detail, once per run.

| § | Page | Open it when |
|---|---|---|
| 1 | [`01-scope-and-providers.md`](notifications-blueprint/01-scope-and-providers.md) | scope, module paths, provider bindings, mail sink |
| 2 | [`02-wiring.md`](notifications-blueprint/02-wiring.md) | you wire one notification and its targets |
| 3 | [`03-write-validate-ux.md`](notifications-blueprint/03-write-validate-ux.md) | write order, the gate, `frontendDocument` |

## The steps

1. **Check scope and providers** (page 1): one event per notification, provider entries present.
2. **Derive the inventory** per definition and channel: topic, view, template fields, targets (page 2).
3. **Write** the options, each notification in one bundled edit, then the documentation (page 3).
4. **Validate, build `notification`, run the completeness gate and report** (page 3).

## Rules (id and one line; the page holds the full text)

### 1. Scope and providers: [`01-scope-and-providers.md`](notifications-blueprint/01-scope-and-providers.md)

- **NB1.1 Event-level, not concept-level.** One notification, one business event.
- **NB1.2 Auth flows are out of scope.** Reset, codes, login alerts belong to auth.
- **NB1.3 Email is the default channel.** Several channels = one notification per channel.
- **NB1.4 Targets are real.** Never invent a role or a recipient path.
- **NB1.5 Structural map**: `notificationService` at the root; `targets`, singular `template`.
- **NB1.6 Providers — bound in Phase 1, referenced here by name**; a missing entry is a Phase 1 gap.
- **NB1.7 WhatsApp (Meta): ONE webhook URL per provider**; a surface names the provider, never its own webhook.
- **NB1.8 A missing EMAIL provider never produces mail**; assert the API's result, ask `/v1/mail/mock-status`.

### 2. Wiring: [`02-wiring.md`](notifications-blueprint/02-wiring.md)

- **NB2.1 Name** the definition's camelCase name; a channel suffix only when multi-channel.
- **NB2.2 Trigger topic** derived by the event-bus rules, never guessed.
- **NB2.3 Payload view** must exist in `bffService/dataViews`; a missing one goes back to the bff task.
- **NB2.4 `dataViewIdPathInPayload`** is BARE (`orderId`), never `data.`-prefixed.
- **NB2.5 `condition`** is null-normalized: a negated check FIRES on absent data.
- **NB2.6 Templates** use REAL field names of the view or payload.
- **NB2.7 `isStored`** true for `inApp` only.
- **NB2.8 Targets**: the cheapest `targetKind` that resolves; an unresolved target is a recorded gap.

### 3. Write, gate, UX: [`03-write-validate-ux.md`](notifications-blueprint/03-write-validate-ux.md)

- **NB3.1 Scaffold-then-fill**: the full inventory first, then one notification per write.
- **NB3.2 Each event-notification** is ONE bundled write with its FULL `targets` chapter.
- **NB3.3 Machine completeness gate**: every definition × channel and target, deviations recorded.
- **NB3.4 Report** notifications, bindings, skipped targets, provider gaps, validation.
- **NB3.5 `frontendDocument`** 4-8 sentences of UX intent in `documentation`.
- **NB3.6 Telegram chat surfaces bind the same way.** One provider with both keys.
