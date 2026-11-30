# ReadMailAction (brief)

**Level:** `section` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [ReadMailAction.md](./ReadMailAction.md) · Ontology: [ReadMailAction in Part 1](../ontology/ReadMailAction.md)

**Extends:** [BusinessApiAction](./BusinessApiAction.brief.md)

Fetches ONE full message from a MailAccount's mailbox by its RFC 5322 `messageId` — bodies (`text`/`html`) plus attachment content — and stores it in the context.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `mailAccount` | `String` | yes |  |  | Codename of a `projectSettings.mailAccountsSettings.mailAccounts[]` entry — the mailbox to read from. |
| `messageId` | [`MScript`](./MScript.brief.md) | yes |  |  | MScript expression evaluating to the RFC 5322 Message-ID of the message to fetch (angle brackets optional) — typically `this.newMail.messageId` from |
| `mailbox` | [`MScript`](./MScript.brief.md) | no |  |  | Optional MScript expression naming ONE connected mailbox when `mailAccount` is a mailbox TEMPLATE (ownerScope tenant or user); refused on a project account |
| `markSeen` | [`MScript`](./MScript.brief.md) | no |  |  | Optional MScript expression evaluating to a boolean. |
| `includeAttachments` | [`MScript`](./MScript.brief.md) | no |  |  | Optional MScript expression evaluating to a boolean. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.

Example, migration and notes: the full page.
