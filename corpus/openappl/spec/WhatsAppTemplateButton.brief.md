# WhatsAppTemplateButton (brief)

**Level:** `subsection` · **Family:** [EventNotification](../ontology/families.md#eventnotification) (domain `NotificationService`)

Full page: [WhatsAppTemplateButton.md](./WhatsAppTemplateButton.md) · Ontology: [WhatsAppTemplateButton in Part 1](../ontology/WhatsAppTemplateButton.md)

One button of an approved WhatsApp template (Meta).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `type` | `WhatsAppTemplateButtonType` | no | `"quick_reply"` | `quick_reply`, `url`, `phone_number` | The button type: `quick_reply` (a reply button carrying `text`), `url` (opens `url`) or `phone_number` (calls `phoneNumber`). |
| `text` | `String` | yes |  |  | The button label, exactly as approved. |
| `url` | `String` | no |  |  | `url` buttons only: the target URL as approved (a dynamic URL may end in `{{1}}`). |
| `phoneNumber` | `String` | no |  |  | `phone_number` buttons only: the number to call, in international format (e.g. `+905551112233`). |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`

Messages and fixes: the full page.
