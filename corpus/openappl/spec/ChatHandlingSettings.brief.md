# ChatHandlingSettings (brief)

**Level:** `subsection` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

Full page: [ChatHandlingSettings.md](./ChatHandlingSettings.md) · Ontology: [ChatHandlingSettings in Part 1](../ontology/ChatHandlingSettings.md)

Deterministic chat handlers and push prompts of one channel provider (`notificationProviders[].chatHandling`), matched in declared order before any AI agent bound to the provider.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `identityStrategy` | `ChatSurfaceIdentityStrategy` | no | `"link"` | `link`, `phone` | How a sender is resolved to an application user before a handler runs: 'link' (default; an account linked with a link code only) or 'phone' (WhatsApp only |
| `helpText` | `Text` | no |  |  | The help reply's first lines, sent for an unknown `/command` and a bare `/start` on a handler-only provider. |
| `privateOnly` | `Boolean` | no | `true` |  | When true (the default) the handlers of this provider take only a message sent in the sender's OWN chat: a Telegram message whose chat is not the sender's |
| `handlers` | [`ChatHandler`](./ChatHandler.brief.md)[] | no |  |  | The handlers, in MATCH ORDER: the first handler whose match fits an inbound message claims it, and a claimed message runs exactly one handler, at most once. |
| `prompts` | [`ChatPrompt`](./ChatPrompt.brief.md)[] | no |  |  | Push prompts of this provider: an EventNotification delivered by this provider whose message carries choices (WhatsApp reply buttons, a list, or the quick-reply |

## Constraints

`INVALID_ENUM_VALUE`, `DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
