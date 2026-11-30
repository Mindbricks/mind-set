# SendSmsAction (brief)

**Level:** `section` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [SendSmsAction.md](./SendSmsAction.md) · Ontology: [SendSmsAction in Part 1](../ontology/SendSmsAction.md)

**Extends:** [BusinessApiAction](./BusinessApiAction.brief.md)

Sends an SMS message using a configured SMS provider.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `provider` | `String` | no |  |  | Codename of the configured SMS provider. |
| `subject` | [`MScript`](./MScript.brief.md) | yes |  |  | Optional subject line, if supported by the SMS provider. |
| `body` | [`MScript`](./MScript.brief.md) | yes |  |  | An MScript expression that evaluates to the message body. |
| `to` | [`MScript`](./MScript.brief.md) | yes |  |  | An MScript expression that resolves to the recipient's phone number (in international format). |
| `from` | [`MScript`](./MScript.brief.md) | no |  |  | The sender identifier, either a short code or alphanumeric sender name, depending on provider capabilities. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.

Example, migration and notes: the full page.
