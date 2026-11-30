# Notifications module authoring, page 3: write order, validate and gate, UX intent

One section page of the notifications module procedure. The card [`../notifications-blueprint.md`](../notifications-blueprint.md) holds the steps and one line
per rule (ids `NB3.<k>` for this page); this page holds the full text. Read it when a step or a
rule of the card sends you here, once per run. "Section N" in the text names a section of the
former single file; the card's section table says which page holds it.

## 3. Write order (sharded)

Scaffold-then-fill: derive the full inventory first (per definition ×
channel: topic, view binding, template fields, targets), then author one
notification at a time. Run `mindset validate blueprint.json` after each
write and resolve every error before moving on.

1. **`notificationService/serviceSettings/serviceOptions`**: merge in
   `storedNotice` plus the default provider-name
   bindings that Phase 1 providers support.
2. **Each event-notification: ONE bundled edit at
   `notificationService/eventNotifications/<Name>`**:
   `eventNotificationBasics` + `eventDataSettings` + `template` + the
   FULL `targets` chapter in the same payload (named-item semantics —
   send each notification complete).
3. **`notificationService/serviceSettings/documentation`**: set
   `{ frontendDocument: "..." }` (section 5).

Per-section writes (`.../eventNotifications/<Name>/targets/<T>`) are for
the fix loop and change requests only.

## 4. Validate, build, gate

1. Validate the module (`mindset validate blueprint.json`, then an OpenAPPL
   validation tool or compiler when one is available) and drive `notificationService` to zero errors.
2. Building the system service **`notification`** and checking its health
   happen on the hosting platform, outside this procedure.
3. **Machine completeness gate:** diff the spec inventory (every
   definition × channel, every target) against the live state
   (`notificationService/eventNotifications` in `blueprint.json`). Every
   definition must have its event-notification; every skipped target or
   unbound view must be a recorded deviation, not an accident.
4. Report: notifications written per channel, view bindings (and any
   definitions left payload-only), targets skipped as unresolvable,
   provider-binding gaps routed to Phase 1, validation status.

## 5. Document UX intent (`frontendDocument`)

At `notificationService/serviceSettings/documentation/frontendDocument` —
4-8 sentences the frontend generation reads for the in-app notification
UI: notification-center surface (bell + badge, page, or panel), realtime
delivery expectation (live push vs polling), read/unread handling,
grouping/filtering, and email template style direction (transactional and
minimal vs branded). Do not write to `notificationService` directly —
module-level primitives do not exist; the field lives in the
`documentation` section.

**Telegram chat surfaces bind the same way.** A `kind: "telegram"` entry is
the channel provider of an agent surface or an mcpbff exposure: its
`telegramBotToken` sends the replies and its `telegramWebhookSecret` (a
catalog key; without it the webhook fails closed) verifies the surface's
webhook. Declare the provider once, with both keys, and name it from
`chatSurfaces[].provider`; never a bot entry, never a `CHAT_PROVIDER_*` env.
