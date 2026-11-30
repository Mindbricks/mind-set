# NotificationWhatsAppTemplate (brief)

**Level:** `subsection` · **Family:** [EventNotification](../ontology/families.md#eventnotification) (domain `NotificationService`)

Full page: [NotificationWhatsAppTemplate.md](./NotificationWhatsAppTemplate.md) · Ontology: [NotificationWhatsAppTemplate in Part 1](../ontology/NotificationWhatsAppTemplate.md)

An approved WhatsApp template for a jobType='whatsapp' EventNotification: the Meta template name or the Twilio Content SID, its language, and the parameter scripts.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | The template to send. |
| `language` | `String` | no |  |  | The Meta template language code, exactly as the template is approved: `en`, `en_US`, `tr`, `pt_BR`. |
| `components` | [`MScript`](./MScript.brief.md) | no |  |  | Meta only. |
| `contentVariables` | [`MScript`](./MScript.brief.md) | no |  |  | Twilio only. |
| `category` | `WhatsAppTemplateCategory` | no | `null` | `utility`, `marketing`, `authentication` | The Meta template category the template is submitted under: `utility` (a transactional update the recipient expects, e.g. an order confirmation), `marketing` |
| `body` | `Text` | no |  |  | The Meta-approved BODY text of the template, with positional variables `{{1}}`, `{{2}}`, ... numbered from 1 without gaps, e.g. |
| `header` | `String` | no |  |  | Optional TEXT header of the template, exactly as approved. |
| `footer` | `String` | no |  |  | Optional footer text of the template, exactly as approved. |
| `buttons` | [`WhatsAppTemplateButton`](./WhatsAppTemplateButton.brief.md)[] | no |  |  | Optional buttons of the template, in the approved order: quick replies, a URL or a phone number. |
| `samples` | `String`[] | no |  |  | One sample value per body placeholder, in `{{1}}`, `{{2}}`, ... order (Meta requires a sample for every variable when the template is submitted), e.g. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`

Messages and fixes: the full page.
