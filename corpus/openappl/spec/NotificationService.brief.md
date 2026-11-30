# NotificationService (brief)

**Level:** `module` · **Family:** [NotificationService](../ontology/families.md#notificationservice)

Full page: [NotificationService.md](./NotificationService.md) · Ontology: [NotificationService in Part 1](../ontology/NotificationService.md)

Defines the global notification configuration for the project.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `serviceSettings` | [`NotificationServiceSettings`](./NotificationServiceSettings.brief.md) | yes |  |  | NotificationServiceSettings defines the basic notification configuration for the project — module-level UX prompt + default-provider-name selection. |
| `eventNotifications` | [`EventNotification`](./EventNotification.brief.md)[] | no |  |  | An array of event-based notification definitions. |
| `whatsappIngress` | [`WhatsAppIngressSettings`](./WhatsAppIngressSettings.brief.md) | no |  |  | OPTIONAL — extra listeners on the WhatsApp (Meta Cloud) inbound dispatcher. |

## Constraints

`REQUIRED_FIELD_MISSING`, `DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
