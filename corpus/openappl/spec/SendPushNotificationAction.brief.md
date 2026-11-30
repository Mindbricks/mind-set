# SendPushNotificationAction (brief)

**Level:** `section` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [SendPushNotificationAction.md](./SendPushNotificationAction.md) · Ontology: [SendPushNotificationAction in Part 1](../ontology/SendPushNotificationAction.md)

**Extends:** [BusinessApiAction](./BusinessApiAction.brief.md)

Sends a push notification using a configured provider (e.g., Firebase, OneSignal).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `provider` | `String` | no |  |  | Codename of the configured push provider. |
| `subject` | [`MScript`](./MScript.brief.md) | yes |  |  | The notification title or heading, rendered via MScript. |
| `body` | [`MScript`](./MScript.brief.md) | yes |  |  | The body text of the notification, defined via MScript. |
| `to` | [`MScript`](./MScript.brief.md) | yes |  |  | The recipient device ID or user identifier, evaluated from context. |
| `from` | [`MScript`](./MScript.brief.md) | no |  |  | Optional sender or topic ID. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.

Example, migration and notes: the full page.
