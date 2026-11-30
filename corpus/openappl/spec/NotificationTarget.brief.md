# NotificationTarget (brief)

**Level:** `section` · **Family:** [EventNotification](../ontology/families.md#eventnotification) (domain `NotificationService`)

Full page: [NotificationTarget.md](./NotificationTarget.md) · Ontology: [NotificationTarget in Part 1](../ontology/NotificationTarget.md)

Defines a recipient or list of recipients for an event notification.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `targetName` | `String` | yes |  |  | A unique, human-readable name for the target. |
| `targetKind` | `NotificationTargetKind` | no | `"userId"` | `userId`, `email`, `phoneNumber`, `whatsappPhone`, `telegramHandle`, `deviceToken`, `role`, `userGroup` | What kind of recipient this target declares. |
| `targetPathInData` | `String` | no |  |  | The path to the contact handle(s) inside the notification's data. **The root is the event RECORD, not the wire envelope**: the generated listener unwraps |
| `targetValue` | `String` | no |  |  | The STATIC audience name for the audience target kinds — ignored (and normally null) for every other kind. |
| `scope` | `NotificationTargetScope` | no | `"tenant"` | `tenant`, `global` | Tenant scope of an audience (`role`/`userGroup`) target in a MULTI-TENANT project — ignored elsewhere. |
| `isArray` | `Boolean` | yes |  |  | Indicates whether the target path contains a list of contact handles. |
| `targetUserIdInArrayTargetItem` | `String` | no |  |  | When `targetKind: 'userId'` and `isArray: true`, this is the property name inside each item that holds the user id. |
| `targetItemNameInArray` | `String` | no |  |  | If the target is an array, the path to the ARRAY CONTAINER - the array itself - inside the notification data. |
| `condition` | [`MScript`](./MScript.brief.md) | no |  |  | An MScript expression evaluated ONCE PER TARGET, never per array item. |
| `itemCondition` | [`MScript`](./MScript.brief.md) | no |  |  | Optional per-item MScript filter for an isArray target on nodejs. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`, `INVALID_DOT_PATH`, `NOTIF_ARRAY_CONDITION_ITEM_READ`, `NOTIF_ITEM_CONDITION_NOT_ARRAY`

Messages and fixes: the full page.
