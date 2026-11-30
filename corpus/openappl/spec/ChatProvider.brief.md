# ChatProvider (brief)

**Level:** `subsection` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

Full page: [ChatProvider.md](./ChatProvider.md) · Ontology: [ChatProvider in Part 1](../ontology/ChatProvider.md)

RETIRED (patterns 1.60.0) - a legacy chat bot, kept loadable for the on-load conversion only.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | RETIRED. |
| `surface` | `ChatSurfaceType` | no | `"telegram"` | `telegram`, `whatsapp` | RETIRED. |
| `webhookPath` | `String` | no |  |  | RETIRED. |
| `botToken` | `String` | no |  |  | RETIRED. |
| `verifyToken` | `String` | no |  |  | RETIRED. |
| `appSecret` | `String` | no |  |  | RETIRED. |
| `phoneNumberId` | `String` | no |  |  | RETIRED. |
| `whatsappProvider` | `String` | no |  |  | RETIRED. |
| `exposeInMcpbff` | `Boolean` | no | `false` |  | RETIRED. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
