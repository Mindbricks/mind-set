# NotificationServiceSettings (brief)

**Level:** `chapter` · **Family:** [NotificationServiceSettings](../ontology/families.md#notificationservicesettings) (domain `NotificationService`)

Full page: [NotificationServiceSettings.md](./NotificationServiceSettings.md) · Ontology: [NotificationServiceSettings in Part 1](../ontology/NotificationServiceSettings.md)

Defines the basic notification configuration for the project.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `documentation` | [`ModuleDocumentation`](./ModuleDocumentation.brief.md) | no |  |  | Module-level frontend UX prompt for notification centers, bell icons, toasts, read/unread presentation, categorization and email style. |
| `serviceOptions` | [`NotificationServiceOptions`](./NotificationServiceOptions.brief.md) | yes |  |  | Defines the default notification provider per channel and storage policy. |

## Constraints

`REQUIRED_FIELD_MISSING`

Messages and fixes: the full page.
