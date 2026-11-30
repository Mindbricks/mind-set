# NotificationTemplate (brief)

**Level:** `section` · **Family:** [EventNotification](../ontology/families.md#eventnotification) (domain `NotificationService`)

Full page: [NotificationTemplate.md](./NotificationTemplate.md) · Ontology: [NotificationTemplate in Part 1](../ontology/NotificationTemplate.md)

Defines a notification template used to render the content of event notifications.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | The unique name of the notification template. |
| `description` | `Text` | no |  |  | A brief description of the template's purpose and usage. |
| `subjectTemplate` | `Text` | yes |  |  | The EJS template text used to generate the notification subject line. |
| `bodyTemplate` | `Text` | yes |  |  | The EJS template text used to generate the notification body content. |
| `parser` | `String` | no | `"ejs"` |  | The template rendering engine. |
| `variants` | [`NotificationTemplateVariant`](./NotificationTemplateVariant.brief.md)[] | no |  |  | Per-language versions of THIS template. |
| `renderPerRecipient` | `Boolean` | no |  |  | Opt in to rendering this template INSIDE the recipient fan-out, once per recipient, with a `recipient` object (`{ userId, handle, language, channel }`) |
| `whatsappTemplate` | [`NotificationWhatsAppTemplate`](./NotificationWhatsAppTemplate.brief.md) | no |  |  | The WhatsApp TEMPLATE this notification sends on a jobType='whatsapp' event, instead of the rendered subject/body text. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
