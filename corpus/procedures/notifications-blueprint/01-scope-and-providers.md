# Notifications module authoring, page 1: scope rules, structure, providers

One section page of the notifications module procedure. The card [`../notifications-blueprint.md`](../notifications-blueprint.md) holds the steps and one line
per rule (ids `NB1.<k>` for this page); this page holds the full text. Read it when a step or a
rule of the card sends you here, once per run. "Section N" in the text names a section of the
former single file; the card's section table says which page holds it.

## 1. Scope rules (carried from the corpus)

- **Event-level, not concept-level.** Each notification corresponds to
  exactly ONE business event: `orderCreated`, `paymentConfirmed`,
  `messageReceived` — never a grouped `orderActivity`.
- **Auth flows are out of scope.** Password reset, verification codes,
  login alerts, session events are handled by the auth service — never
  define notifications for them. A welcome email on a business event IS in
  scope.
- **Email is the default channel.** The spec normally collapses channels
  to email; honor its channel column as written. A definition genuinely
  listing multiple channels (rare — time-critical alerts) becomes N
  separate event-notifications, one per channel.
- **Targets are real.** Target roles/recipients come from the spec and
  must resolve to something the project actually has (a field on the
  payload view, or a real declared role value) — never invent.

### Structural map — how it differs from the generic service shape

The module lives at the project-root path `notificationService` (NOT under
`services/`). Top-level pattern `NotificationService` — two chapters:

| Blueprint path | Pattern | What it holds |
|---|---|---|
| `notificationService/serviceSettings/serviceOptions` | `NotificationServiceOptions` | `storedNotice`, `notificationLogRetentionDays`, default provider bindings (below) |
| `notificationService/serviceSettings/documentation` | `ModuleDocumentation` | `frontendDocument` — UX-intent prose (section 5) |
| `notificationService/eventNotifications/<Name>` | `EventNotification` | one named item per notification × channel |
| `... /<Name>` → `eventNotificationBasics` | `EventNotificationBasics` | `name`, `description`, `isStored`, `jobType` (the channel), `triggerSource`, optional `providerName` override, `actionDeepLink`, `fromUser` |
| `... /<Name>` → `eventDataSettings` | `EventDataSettings` | `channel` (Kafka topic), `dataViewName`, `dataViewIdPathInPayload`, `condition`, `includeData` |
| `... /<Name>` → `template` | `NotificationTemplate` | `name`, `subjectTemplate`, `bodyTemplate`, `parser` (`ejs` default) |
| `... /<Name>/targets/<TargetName>` | `NotificationTarget` | recipient resolution — one named item per target |

The path segment is `targets`, NOT `notificationTargets`; the template
section is singular `template`, NOT `templateSettings`. The generated
service builds under the system service name **`notification`**.

### Providers — bound in Phase 1, referenced here by name

The module does NOT carry provider credentials or per-provider settings
blocks. Channel providers live in
`projectSettings/notificationProvidersSettings` and were created in Phase 1
(org-registered integrations; credentials blank/managed). Here you only
BIND by codename: `serviceOptions.defaultEmailProviderName` /
`defaultSmsProviderName` / `defaultPushProviderName` (plus telegram /
whatsapp variants) must each match a `notificationProviders[]` entry of a
compatible kind; a per-notification override goes in
`eventNotificationBasics.providerName`. If a needed provider entry is
missing, that is a Phase 1 gap — surface it to the orchestrator; do not
invent provider entries here.

**WhatsApp (Meta): ONE webhook URL per provider, and it is not yours to
invent.** Meta sends everything about a WhatsApp number - inbound customer
messages, the delivery statuses of the project's own sends, other field
changes - to ONE callback URL. The platform therefore exposes exactly one
door per `kind: "whatsapp", provider: "whatsapp"` entry, on the notification
service: `GET|POST /v1/whatsapp-webhooks/meta/<providerName>`, verified with
that entry's `whatsappAppSecret`, answering the handshake with its
`whatsappVerifyToken`, and routing the messages to the agent surfaces and
mcpbff exposures that name the provider (`chatSurfaces[].provider`) and the
statuses to the delivery log. Design consequences: a chat surface NEVER gets
its own webhook path, app secret, verify token or send credential - it names
the provider (`provider: "<name>"`), and its replies post with the provider's
`whatsappAccessToken` / `whatsappPhoneNumberId` / `whatsappApiVersion`; chat
bots (`chatProvidersSettings`) are RETIRED and never written - an old one
converts on load; a provider backs at most ONE conversational consumer (an
agent surface or an mcpbff exposure), so a second assistant on the same
number is a design error; one provider is one Meta app secret, so a second
Meta app is a second provider entry;
the design never writes the URL into the blueprint - the build answer of the
notification service prints it per deploy slot (`inboundWebhooks`), and the
user pastes it into the Meta dashboard once per number (per-number or
per-WABA callback override when several providers share one app). The older
`/v1/notification-webhooks/whatsapp/<name>` and
`/agents/<agent>/whatsapp/webhook` URLs no longer exist.

**A missing EMAIL provider never produces mail — and only sometimes produces
an error.** Mail has a built-in fallback that needs no declared entry: when
the selected email provider's credentials are incomplete, or when the project
has no `kind: "email"` entry at all, the framework routes the message at its
mock SMTP sink. **Where the sink host is provisioned, the send reports SUCCESS**
— nothing validates red, nothing throws, nothing bounces, the mail
just never arrives, and a module wired against a nonexistent email provider
looks perfectly healthy in every check this guide runs. **Where the sink host
is not provisioned the sends FAIL LOUDLY** instead (SMTP connect timeouts
against `__mailsink__`, retried, `failed` delivery rows) — different noise,
identical cause. Either way the send's own status says nothing about
delivery, so never assert a notification by "the send returned 200": assert
the API's own result, and start every "mail stopped arriving" triage at
`notificationProviders[].kind`. `GET /v1/mail/mock-status` answers "is mail
sinking here, and why" in ONE call — ASK THE NOTIFICATION SERVICE (or another
mail-sending service). On a sender its `sink.reason` tells
`incomplete-credentials` (a provider whose keys are placeholders) apart from
`no-channel-match` (no `kind: "email"` entry at all, the shape an
org-to-project copy used to produce). A service that sends no mail (auth, bff,
most business services) answers `sink.engaged: false`,
`sink.reason: "not-a-mail-sender"` and lists the services that do send in
`sink.sendingServices`; that answer says nothing about the project's
providers, so re-ask one of the named services. `/v1/ai/mock-status` and
`/v1/buckets/mock-status` answer the same question for their families. Treat "no email notification provider in
`projectSettings/notificationProvidersSettings`" as a BLOCKING Phase 1 gap
for any email notification, and say so in the report. (The usual cause is
the mail trap: an email provider written into
`mailAccounts[]`, which is an inbound mailbox, not a send channel.)

> The Ada corpus described enum-valued `emailProvider`/`smsProvider`/
> `pushProvider` fields with per-provider settings blocks on the module —
> that shape is gone; the provider catalog moved to `projectSettings`.
> When in doubt, read `openappl/spec/NotificationServiceOptions.md` and its `openappl.json` entry.
