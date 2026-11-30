# ChatSurfaceSettings (brief)

**Level:** `subsection` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

Full page: [ChatSurfaceSettings.md](./ChatSurfaceSettings.md) · Ontology: [ChatSurfaceSettings in Part 1](../ontology/ChatSurfaceSettings.md)

Binds a chat consumer (an aiAgent, or the mcpbff assistant through `mcpbffSettings.chatSurfaces[]`) to one messaging surface by naming a CHANNEL PROVIDER.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `provider` | `String` | yes |  |  | Name of the channel provider this surface binds to - must match a `projectSettings.notificationProvidersSettings.notificationProviders[].name` whose kind |
| `chatProvider` | `String` | no |  |  | RETIRED (patterns 1.60.0). |
| `webhookPath` | `String` | no |  |  | TELEGRAM only — optional override of the webhook path the provider calls to deliver inbound messages. |
| `identityStrategy` | `ChatSurfaceIdentityStrategy` | no | `"link"` | `link`, `phone` | How inbound senders are resolved to an application user: 'link' (explicit link-code only) or 'phone' (auto-bind via the channel-asserted phone). |
| `typingIndicator` | `Boolean` | no | `true` |  | Show best-effort activity while the agent or MCP BFF assistant runs. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`

Messages and fixes: the full page.
