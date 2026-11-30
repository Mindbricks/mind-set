# WhatsAppIngressRoute (brief)

**Level:** `section` · **Family:** [WhatsAppIngressSettings](../ontology/families.md#whatsappingresssettings) (domain `NotificationService`)

Full page: [WhatsAppIngressRoute.md](./WhatsAppIngressRoute.md) · Ontology: [WhatsAppIngressRoute in Part 1](../ontology/WhatsAppIngressRoute.md)

One explicit listener on a WhatsApp provider's door.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | Unique route name; the topic is `<codename>-whatsapp-route-<name>`. |
| `provider` | `String` | yes |  |  | The WhatsApp notification provider (`kind: whatsapp`, `provider: whatsapp`) whose door this route listens on. |
| `events` | `WhatsAppIngressEventKind`[] | no |  | `messages`, `statuses`, `other`, `all` | Which events of the provider the route takes: `messages`, `statuses`, `other`, or `all`. |
| `messageTypes` | `String`[] | no |  |  | For `messages`: only these Meta message types (`text`, `interactive`, `image`, `audio`, `document`, `location`, `reaction`, ...). |
| `exclusive` | `Boolean` | no | `false` |  | When true, the events this route matches are published ONLY to the route topic and no longer reach the implicit consumers (the bound agents / bots for messages |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
