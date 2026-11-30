# NotificationServiceOptions (brief)

**Level:** `section` · **Family:** [NotificationServiceSettings](../ontology/families.md#notificationservicesettings) (domain `NotificationService`)

Full page: [NotificationServiceOptions.md](./NotificationServiceOptions.md) · Ontology: [NotificationServiceOptions in Part 1](../ontology/NotificationServiceOptions.md)

Default notification provider per channel plus storage policy.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `storedNotice` | `Boolean` | no | `false` |  | Determines whether notifications will be persisted and listed within the app. |
| `notificationLogRetentionDays` | `Integer` | no | `7` |  | Retention window in days for the ES-backed notificationLog index (slice 9.5). |
| `logRetentionDays` | `Integer` | no | `null` |  | Database retention window in days for notificationLog delivery-attempt rows. |
| `defaultEmailProviderName` | `String` | no |  |  | Codename of the default email-channel provider for this project. |
| `defaultSmsProviderName` | `String` | no |  |  | Codename of the default SMS-channel provider. |
| `defaultPushProviderName` | `String` | no |  |  | Codename of the default push-channel provider. |
| `defaultTelegramProviderName` | `String` | no |  |  | Codename of the default Telegram-channel provider. |
| `defaultWhatsappProviderName` | `String` | no |  |  | Codename of the default WhatsApp-channel provider. |

## Constraints

`INVALID_CODE_NAME_FORMAT`, `VALUE_OUT_OF_RANGE`

Messages and fixes: the full page.
