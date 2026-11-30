# SendWhatsAppAction (brief)

**Level:** `section` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [SendWhatsAppAction.md](./SendWhatsAppAction.md) · Ontology: [SendWhatsAppAction in Part 1](../ontology/SendWhatsAppAction.md)

**Extends:** [BusinessApiAction](./BusinessApiAction.brief.md)

Sends a WhatsApp Business message using a configured WhatsApp provider — either Meta WhatsApp Cloud API (provider='whatsapp') or Twilio's WhatsApp channel (provider='twilio' with kind='whatsapp').

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `provider` | `String` | no |  |  | Codename of the configured WhatsApp provider. |
| `subject` | [`MScript`](./MScript.brief.md) | no |  |  | Optional subject prefix for the message — combined with `body` when supported by the provider variant. |
| `body` | [`MScript`](./MScript.brief.md) | yes |  |  | An MScript expression that evaluates to the free-form message body. |
| `to` | [`MScript`](./MScript.brief.md) | yes |  |  | An MScript expression that resolves to the recipient phone in E.164 format (with or without the leading '+'). |
| `from` | [`MScript`](./MScript.brief.md) | no |  |  | Optional sender override. |
| `template` | `String` | no |  |  | Optional approved WhatsApp template. |
| `templateVariables` | [`MScript`](./MScript.brief.md) | no |  |  | Optional MScript that resolves to the template parameters. |
| `templateLanguage` | [`MScript`](./MScript.brief.md) | no |  |  | Optional MScript that resolves to the Meta template language code (`'en'`, `'tr'`, `'pt_BR'`, or a per-recipient read such as `this.customer.language`). |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.

Example, migration and notes: the full page.
