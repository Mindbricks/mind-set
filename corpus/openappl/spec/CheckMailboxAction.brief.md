# CheckMailboxAction (brief)

**Level:** `section` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [CheckMailboxAction.md](./CheckMailboxAction.md) · Ontology: [CheckMailboxAction in Part 1](../ontology/CheckMailboxAction.md)

**Extends:** [BusinessApiAction](./BusinessApiAction.brief.md)

Checks a MailAccount's mailbox on demand and stores the matching message summaries in the context.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `mailAccount` | `String` | yes |  |  | Codename of a `projectSettings.mailAccountsSettings.mailAccounts[]` entry — the mailbox to check. |
| `unseenOnly` | [`MScript`](./MScript.brief.md) | no |  |  | Optional MScript expression evaluating to a boolean. |
| `mailbox` | [`MScript`](./MScript.brief.md) | no |  |  | Optional MScript expression naming ONE connected mailbox when `mailAccount` is a mailbox TEMPLATE (ownerScope tenant or user); refused on a project account |
| `since` | [`MScript`](./MScript.brief.md) | no |  |  | Optional MScript expression evaluating to an ISO-8601 date string or `Date` — only messages the server received on/after that date match (IMAP SINCE, day |
| `from` | [`MScript`](./MScript.brief.md) | no |  |  | Optional MScript expression evaluating to a string matched against the From header (case-insensitive substring, e.g. `{ "js": "'@acme.com'" }`). |
| `subjectContains` | [`MScript`](./MScript.brief.md) | no |  |  | Optional MScript expression evaluating to a string matched against the Subject header (case-insensitive substring). |
| `limit` | [`MScript`](./MScript.brief.md) | no |  |  | Optional MScript expression evaluating to the maximum number of summaries to return. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.

Example, migration and notes: the full page.
