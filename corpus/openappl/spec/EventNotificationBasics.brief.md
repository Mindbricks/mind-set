# EventNotificationBasics (brief)

**Level:** `section` · **Family:** [EventNotification](../ontology/families.md#eventnotification) (domain `NotificationService`)

Full page: [EventNotificationBasics.md](./EventNotificationBasics.md) · Ontology: [EventNotificationBasics in Part 1](../ontology/EventNotificationBasics.md)

Defines the basic properties of an event notification, including its name, description, storage behavior, and job type.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | The unique, human-readable name of the event notification. |
| `description` | `Text` | no |  |  | A brief explanation of the event notification's purpose and scope. |
| `isStored` | `Boolean` | no | `false` |  | Determines whether the notification should be stored in the database for future reference. |
| `jobType` | `NotificationJobTypes` | yes |  | `email`, `sms`, `push`, `telegram`, `whatsapp`, `inApp` | The type of notification to send: email, sms, push, telegram, whatsapp, or inApp. |
| `actionDeepLink` | [`MScript`](./MScript.brief.md) | no |  |  | An MScript expression that generates a deep link for client-side actions. |
| `actionText` | [`MScript`](./MScript.brief.md) | no |  |  | An MScript expression defining the display text for the action deep link in the frontend interface. |
| `fromUser` | [`MScript`](./MScript.brief.md) | no |  |  | Reserved MScript sender intent. |
| `dedupKey` | [`MScript`](./MScript.brief.md) | no |  |  | An optional MScript expression that names WHAT this notification is about, for the delivery dedup gate of the Node.js, .NET, Java, Rust and Python notification |
| `triggerSource` | `EventTriggerSource` | no | `"kafka"` | `kafka`, `geofence` | What triggers this notification. 'kafka' (default) — a real Kafka topic named in eventDataSettings.channel (typically a DB-event topic from another service). |
| `providerName` | `String` | no |  |  | Optional override of the default notification provider for this event. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
