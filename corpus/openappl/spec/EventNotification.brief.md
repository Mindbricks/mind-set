# EventNotification (brief)

**Level:** `chapter` · **Family:** [EventNotification](../ontology/families.md#eventnotification) (domain `NotificationService`)

Full page: [EventNotification.md](./EventNotification.md) · Ontology: [EventNotification in Part 1](../ontology/EventNotification.md)

Defines a single event-triggered notification within the project.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `eventNotificationBasics` | [`EventNotificationBasics`](./EventNotificationBasics.brief.md) | yes |  |  | Basic properties of the event notification, including its name, description, storage behavior, and job type. |
| `eventDataSettings` | [`EventDataSettings`](./EventDataSettings.brief.md) | yes |  |  | Settings for how the notification extracts and processes data from the incoming event. |
| `geofenceTrigger` | [`GeofenceTrigger`](./GeofenceTrigger.brief.md) | no |  |  | Required when triggerSource='geofence'. |
| `targets` | [`NotificationTarget`](./NotificationTarget.brief.md)[] | no |  |  | A list of NotificationTarget objects that define how to extract recipients from the rendered data. |
| `template` | [`NotificationTemplate`](./NotificationTemplate.brief.md) | yes |  |  | The notification template used to render the notification content. |
| `contentModeration` | [`ContentModeration`](./ContentModeration.brief.md) | no |  |  | Decision-moderated outbound content for this notification: objectModeration applied to the RENDERED subject and body. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INCOMPATIBLE_TARGET_KIND`, `INVALID_GEOFENCE_ACTION`, `MISSING_GEOFENCE_TRIGGER`, `NOTIF_DATA_LANG_WORKAROUND`, `NOTIF_DEDUP_KEY_NOT_EMITTED`, `NOTIF_DEEPLINK_MALFORMED`, `NOTIF_DUPLICATE_TARGET_NAME`, `NOTIF_RENDER_PER_RECIPIENT_UNUSED`, `NOTIF_TARGET_ARRAY_ITEM_IDENTITY_MISSING`, `NOTIF_TARGET_CONDITION_RECEIVER_UNKNOWN`, `NOTIF_TARGET_SOURCE_INCOHERENT`, `NOTIF_TEMPLATE_ROOT_NOT_IN_CONTEXT`, `NOTIF_TEMPLATE_SYNTAX`, `NOTIF_TEMPLATE_UNRESOLVED_ROOT`, `NOTIF_VARIANT_DUPLICATE_LANGUAGE`, `NOTIF_VARIANT_EMPTY`, `NOTIF_VARIANT_MALFORMED`, `NOTIF_VARIANT_NO_FALLBACK`, `NOTIF_VARIANT_NO_LANGUAGE`, `NOTIF_VARIANT_NO_LANGUAGE_SOURCE`, `NOTIF_VARIANT_SLOT_MISSING`, `NOTIFICATION_TARGET_PATH_IGNORED`, `NOTIFICATION_TARGET_PATH_MISSING`, `NOTIFICATION_TARGET_ROLE_UNKNOWN`, `NOTIFICATION_TARGET_TENANT_SCOPE_UNRESOLVED`, `NOTIFICATION_TARGET_USERGROUPS_INACTIVE`, `NOTIFICATION_TARGET_VALUE_MISSING`, `WHATSAPP_TEMPLATE_IGNORED`, `WHATSAPP_TEMPLATE_NAME_INVALID`

Messages and fixes: the full page.

Example, migration and notes: the full page.
