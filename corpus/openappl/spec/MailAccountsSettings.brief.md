# MailAccountsSettings (brief)

**Level:** `section` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

Full page: [MailAccountsSettings.md](./MailAccountsSettings.md) · Ontology: [MailAccountsSettings in Part 1](../ontology/MailAccountsSettings.md)

Container for project-level mail-account configurations (docs/ADR-mail-account-family.md).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `mailAccounts` | [`MailAccount`](./MailAccount.brief.md)[] | no |  |  | List of configured mail accounts. |

## Constraints

`DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
