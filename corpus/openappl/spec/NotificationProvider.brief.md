# NotificationProvider (brief)

**Level:** `subsection` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

Full page: [NotificationProvider.md](./NotificationProvider.md) · Ontology: [NotificationProvider in Part 1](../ontology/NotificationProvider.md)

A named notification provider configuration.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | Unique provider identifier within the project. |
| `kind` | `NotificationProviderKind` | no | `"email"` | `email`, `sms`, `push`, `telegram`, `whatsapp`, `multi` | The notification channel this entry serves. 'email' / 'sms' / 'push' are the traditional channels. 'telegram' / 'whatsapp' are chat platforms. 'multi' |
| `provider` | `NotificationProviderType` | no | `"smtp"` | 14 values, see [NotificationProviderType](./NotificationProvider.md#notificationprovidertype) | The backend provider implementation. |
| `configuration` | [`DataMapSimpleItem`](./DataMapSimpleItem.brief.md)[] | no |  |  | Free-form key/value list of provider-specific credentials and settings. |
| `chatHandling` | [`ChatHandlingSettings`](./ChatHandlingSettings.brief.md) | no |  |  | OPTIONAL - deterministic chat handlers on this CHANNEL PROVIDER (kind `whatsapp` with provider `whatsapp`, or kind `telegram`; any other kind is refused |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`, `DUPLICATE_ASSET_NAME`, `NOTIFICATION_PROVIDER_KIND_DEFAULTED`, `NOTIFICATION_PROVIDER_KIND_UNSUPPORTED`, `NOTIFICATION_PROVIDER_MISSING_CONFIG`, `NOTIFICATION_PROVIDER_PUSH_PLATFORM_APP_MISSING`, `RETIRED_NOTIFICATION_PROVIDER`

Messages and fixes: the full page.
