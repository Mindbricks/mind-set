# MailAccount (brief)

**Level:** `subsection` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

Full page: [MailAccount.md](./MailAccount.md) · Ontology: [MailAccount in Part 1](../ontology/MailAccount.md)

A named mail account — a real mailbox the project can listen to, check, read, and send from (docs/ADR-mail-account-family.md).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | Unique account identifier within the project. |
| `ownerScope` | `MailAccountOwnerScope` | no | `"project"` | `project`, `tenant`, `user` | Who owns the mailbox behind this entry. `project` (the default; an absent ownerScope is project) is the single mailbox the project itself owns: its address |
| `address` | `String` | no |  |  | The mailbox email address this account represents (e.g. support@acme.com). |
| `platform` | `MailAccountPlatform` | no | `"imapSmtp"` | `imapSmtp`, `gmail`, `microsoftGraph` | The mailbox platform connector. `imapSmtp` is the standards-based connector (any IMAP/SMTP host, including Gmail and Microsoft 365 via xoauth2); `gmail` selects |
| `authKind` | `MailAccountAuthKind` | no | `"password"` | `password`, `xoauth2` | The credential model. `password` = basic username/password auth, valid only for platform=imapSmtp (Google/Microsoft retired basic auth). `xoauth2` = OAuth2 |
| `autoListen` | `Boolean` | no | `false` |  | When true, the mcpbff bridge host watches this mailbox (IMAP IDLE / API subscription) and publishes every new message as a normalized envelope to the Kafka |
| `listenTopic` | `String` | no | `"new-email-arrived"` |  | Kafka topic the listener publishes normalized inbound-mail envelopes to. |
| `markAsSeen` | `Boolean` | no | `true` |  | When true (default), the listener flags a message as seen on the mailbox only AFTER its envelope is successfully published to Kafka — an unseen message always |
| `sendEnabled` | `Boolean` | no | `true` |  | When true, send actions may originate new mail on behalf of this account. |
| `replyEnabled` | `Boolean` | no | `true` |  | When true, send actions may reply within an existing thread on behalf of this account (threading via inReplyTo/references headers). |
| `maxMailboxesPerOwner` | `Integer` | no | `null` |  | Template only (ownerScope tenant or user): the most mailboxes ONE owner (one tenant, or one user) may connect to this template. |
| `inlineBody` | `Boolean` | no | `null` |  | Template only (ownerScope tenant or user): when true, the inbound-mail event of a connected mailbox also carries the message body (text and html). |
| `configuration` | [`DataMapSimpleItem`](./DataMapSimpleItem.brief.md)[] | no |  |  | Free-form key/value list of connection settings and credentials. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`, `DUPLICATE_ASSET_NAME`, `UNIQUE_MAIL_ACCOUNT_NAME`

Messages and fixes: the full page.
