# Project settings, page 2: providers

One section page of the project settings guide. The card [`../project-settings.md`](../project-settings.md) holds the steps and one line
per rule (ids `PS2.<k>` for this page); this page holds the full text. Read it when a step or a
rule of the card sends you here, once per run. "Section N" in the text names a section of the
former single file (`project-settings.md`); the card's section table says which page holds it.

## 3. Providers

Parse the provider bullets of the document into a **needs inventory** first (scaffold,
then fill): one row per bullet with its family, brand or name, and any decision that rides
on the bullet (a bucket tier, a capability ruling such as "payouts run as a manual
process"). The inventory is the completeness baseline of section 6. Carry the section 1
class onto every row before you author it.

### Where each family lives

The section, array and brand-field names do **not** all follow the `<family>Providers`
pattern. Read the table; do not derive a path.

| Family (the spec's word) | Section under `projectSettings` | Array | Brand field |
|---|---|---|---|
| notification (email, sms, push, whatsapp, telegram) | `notificationProvidersSettings` | `notificationProviders` | `provider` (+ a per-entry `kind`: the channel) |
| ai | `aiProvidersSettings` | `aiProviders` | `provider` |
| bucket (`tier=remote` only) | `bucketProvidersSettings` | `bucketProviders` | `provider` |
| payment | `paymentProvidersSettings` | `paymentProviders` | `provider` |
| video | `videoProvidersSettings` | `videoProviders` | `provider` |
| invoice | `invoiceProvidersSettings` | `invoiceProviders` | `provider` |
| fiscal | `fiscalProvidersSettings` | `fiscalProviders` | `provider` |
| decision | `decisionProvidersSettings` | `decisionProviders` | `provider` |
| graph | `graphProvidersSettings` | `graphProviders` | `provider` |
| amqp | `amqpProvidersSettings` | `amqpProviders` | `provider` |
| mail **accounts** (inbound mailboxes, section below) | `mailAccountsSettings` | **`mailAccounts`** | **`platform`** |
| big data | `bigLoadProvidersSettings` | **`bigLoadStores`** | **`engine`** |
| social login | `socialLoginProvidersSettings` | `socialLoginProviders` | `provider` (**one entry per brand**) |

- A social login entry's `configuration` is a fixed-shape **object** (`clientId`,
  `clientSecret`, ...), not the named-entry array below.
- There is **no chat family**. Chat bots are retired. A chat surface (an agent's
  `endpointSettings.chatSurfaces[]`, or the gateway assistant's) names a WhatsApp or
  Telegram **notification provider** in `provider`, and that provider owns every credential
  of the channel.
- The keys of each brand, with type, secret flag, required flag, allowed values and
  either/or groups, are in the provider pages of the specification
  (`../openappl/spec/providers/<family>.md`). Never write a key name from memory.

### Entry mechanics

- Write **one array per family**: several bullets of one family make one write.
- `configuration` is an **array** of named items; each item needs `name` and `value`
  (and `secret` where the key is secret).
- Every entry carries a stable, readable `name` (`mainEmailProvider`, `smsProvider`). That
  name is what the patterns of the services reference.
- **`default*ProviderName` is a reference.** Point it at the declared entry's `name` (the
  single entry of its kind), or leave it **absent**. Never write a placeholder string into
  it: an absent key is unset, a dangling reference fails every service build.
- Credentials: see [Secrets in a blueprint](../../openappl/guides/blueprint/secrets.md). A
  required key that is not a secret is never guessed (that page says what to do).

### Two mail surfaces, never interchangeable

Match the **requirement**, not the word in the bullet. This is the most expensive mistake
of the provider step, because nothing fails when you get it wrong.

| The spec says | It means | It goes in |
|---|---|---|
| `mail: sendgrid`, `mail: smtp`, "email provider", "transactional email", "send verification mails" | an **outbound** send channel | `notificationProviders[]` with `kind: "email"` |
| "the support@ mailbox", "read incoming mail", "reply on behalf of", "watch the invoices@ inbox" | a **bidirectional** mailbox the project owns | `mailAccounts[]` |

A bare `mail: <brand>` bullet is an email notification provider unless the bullet describes
reading or replying from a real inbox. The brand settles it when the wording does not:
`mailAccounts[].platform` accepts exactly `imapSmtp`, `gmail` and `microsoftGraph`, which
are mailbox connectors. `sendgrid`, `resend`, `smtp`, `amazonses`, `mailgun` and `postmark`
are `notificationProviders[].provider` values and are not mailbox platforms at all.

Whose mailbox is it? `ownerScope` settles it. A mailbox the **project** owns (the support@
inbox of the product itself) is a plain entry: `ownerScope` absent, `address` set. A
mailbox each **customer** brings ("each company connects its info@", "users connect their
work mailbox") is a **template**: `ownerScope: "tenant"` (a multi-tenant project) or
`"user"` (needs authentication), with no `address` and only the OAuth application and the
server in `configuration`. See
[Connected mailboxes](../../openappl/guides/capabilities/connected-mailboxes.md).

**The failure mode, named: nothing is red.** Put the email provider in `mailAccounts[]`
and the project ships with **no email send channel**. A compiler's mail fallback is built
in: with the channel's credentials incomplete, or the channel absent, every notification
and verification mail goes to a local sink. What happens next depends on where the service
runs, and the two outcomes look nothing alike:

- where the sink is available, the send lands in it and **reports success**: no
  validation error, no build failure, no bounce; verification codes simply never arrive;
- where it is not, the sends **fail loudly** (a connect timeout, one failed delivery row
  per message), which reads like an outage but is the same missing channel from the other
  side.

Neither outcome is delivery. A green send is never proof that mail arrived: check the
channel, not the send's status. Settling it here is the only cheap moment.

### Whose credential is it?

Three spec phrasings look like "store a secret per customer" and are tempting to
hand-build with a key column on a data object or a custom variable per user. Never do
that: each has a setting, and the blueprint carries no secret at all.

| The spec says | It is |
|---|---|
| "each user (or company) uses their own OpenAI / Anthropic key", "BYOK", "customers pay their own AI usage" | `credentialScopes` on the AI provider entry |
| "each workspace / team / company account uses its own AI key, set by its admins, used by its members" | `credentialScopes.resource` on the AI provider entry, naming the workspace data object |
| "each user connects their work mailbox", "each company connects its info@" | a mail account template (`ownerScope`), above |
| "test accounts in development, live account in production", "mock payments while we develop" | the sandbox / live credential sets and `credentialMode` of the provider family |

A spec bullet carries the decision in words (`ai: openai - each user brings their own key,
mandatory`). Read it with this mapping: **mandatory** is `required`; "may use their own" is
`optional`; "each company" is the `tenant` level in a multi-tenant project; "each
workspace" (or "each company" when a user may belong to several) is the `resource` level.
The fields are on [`AiProviderCredentialScopes`](../../openappl/spec/AiProviderCredentialScopes.md);
the cost policy (`costPolicy`) decides who pays for calls made with a scoped key.

Never switch off `publishDbEvents` on the membership or the workspace data object: the
consumers drop a removed member's access on those events.

### Ambiguities, resolved in place

| Situation | Action |
|---|---|
| A bucket bullet with `tier=db` or `tier=native` | no provider entry: those tiers are provider-less. Skip the bullet (it still counts as satisfied) |
| A bullet names a family but no brand | use a brand named elsewhere in the document; else the family's mainstream default (email: a real email brand, and Amazon email is `amazonses`, never `amazonsns`). Check that the brand exists in the provider catalogue. Note the assumption |
| A bullet's family is not a provider family | not this step: skip and report |
| A package or library bullet | belongs to one service: defer it to that service's authoring, and report it |
| `- dropped: <provider> - <reason>` | a visible design decision **not** to bind: honour it and echo it in the report |
| A capability ruling rides a bullet ("payouts run as a manual process") | the entry is still created normally; carry the ruling into the report verbatim, it is design context for later steps |
| Both provider sections are `(none)` | nothing to author; still do sections 2 and 6 |
