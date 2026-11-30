# SendMailAction (brief)

**Level:** `section` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [SendMailAction.md](./SendMailAction.md) · Ontology: [SendMailAction in Part 1](../ontology/SendMailAction.md)

**Extends:** [BusinessApiAction](./BusinessApiAction.brief.md)

Sends an email using a configured email provider — or, when `mailAccount` is set, ON BEHALF OF a project MailAccount through the mcpbff mail bridge (docs/ADR-mail-account-family.md).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `provider` | `String` | no |  |  | Codename of the configured email provider. |
| `mailAccount` | `String` | no |  |  | Codename of a `projectSettings.mailAccountsSettings.mailAccounts[]` entry. |
| `mailbox` | [`MScript`](./MScript.brief.md) | no |  |  | Optional MScript expression naming ONE connected mailbox when `mailAccount` is a mailbox TEMPLATE (ownerScope tenant or user); refused on a project account |
| `subject` | [`MScript`](./MScript.brief.md) | yes |  |  | An MScript expression that evaluates to the email subject. |
| `body` | [`MScript`](./MScript.brief.md) | yes |  |  | An MScript expression that evaluates to the email content, usually a rendered HTML or plaintext string. |
| `to` | [`MScript`](./MScript.brief.md) | yes |  |  | An MScript expression that evaluates to the recipient email address (or a list of addresses). |
| `from` | [`MScript`](./MScript.brief.md) | no |  |  | An MScript expression defining the sender email address. |
| `cc` | [`MScript`](./MScript.brief.md) | no |  |  | Optional MScript expression to specify CC recipients. |
| `attachments` | [`MScript`](./MScript.brief.md) | no |  |  | Optional MScript expression that resolves to an array of attachment objects. |
| `inReplyTo` | [`MScript`](./MScript.brief.md) | no |  |  | Optional MScript expression that evaluates to the RFC 5322 Message-ID of the message being replied to (as delivered in the `new-email-arrived` envelope |
| `references` | [`MScript`](./MScript.brief.md) | no |  |  | Optional MScript expression that evaluates to the full thread chain of RFC 5322 Message-IDs, oldest first (e.g. `{ "js": "this.newMail.references" }`). |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`, `MAIL_TRANSPORT_CONFLICT`, `MAIL_TRANSPORT_REQUIRED`

Messages and fixes: the full page.

Example, migration and notes: the full page.
