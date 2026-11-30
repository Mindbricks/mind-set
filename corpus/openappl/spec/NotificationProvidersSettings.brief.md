# NotificationProvidersSettings (brief)

**Level:** `section` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

Full page: [NotificationProvidersSettings.md](./NotificationProvidersSettings.md) · Ontology: [NotificationProvidersSettings in Part 1](../ontology/NotificationProvidersSettings.md)

Container for notification provider configurations (email, SMS, push, Telegram, WhatsApp).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `notificationProviders` | [`NotificationProvider`](./NotificationProvider.brief.md)[] | no |  |  | List of configured notification providers. |

## Constraints

`DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
