# NotificationTemplateVariant (brief)

**Level:** `subsection` · **Family:** [EventNotification](../ontology/families.md#eventnotification) (domain `NotificationService`)

Full page: [NotificationTemplateVariant.md](./NotificationTemplateVariant.md) · Ontology: [NotificationTemplateVariant in Part 1](../ontology/NotificationTemplateVariant.md)

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `language` | `String` | yes |  |  | The language this variant is written in, as a BCP-47-ish tag: `en`, `tr`, `de`, or a regional tag such as `pt-BR`. |
| `subjectTemplate` | `Text` | no |  |  | This language's subject line. |
| `bodyTemplate` | `Text` | no |  |  | This language's body. |
| `whatsappTemplate` | [`NotificationWhatsAppTemplate`](./NotificationWhatsAppTemplate.brief.md) | no |  |  | This language's WhatsApp template (same shape as NotificationTemplate.whatsappTemplate). |

## Constraints

`REQUIRED_FIELD_MISSING`

Messages and fixes: the full page.
