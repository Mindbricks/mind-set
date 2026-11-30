# GeofenceTrigger (brief)

**Level:** `section` · **Family:** [EventNotification](../ontology/families.md#eventnotification) (domain `NotificationService`)

Full page: [GeofenceTrigger.md](./GeofenceTrigger.md) · Ontology: [GeofenceTrigger in Part 1](../ontology/GeofenceTrigger.md)

Geofence trigger spec — applied to EventNotifications with triggerSource='geofence'.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `action` | `GeofenceTriggerAction` | no | `"enter"` | `enter`, `exit`, `dwell` | Which crossing kind triggers this notification: enter \| exit \| dwell. 'dwell' fires after the device has been continuously inside the fence for at least |
| `fenceTags` | `String`[] | no |  |  | Optional tag any-of filter. |
| `fenceFilter` | [`MScript`](./MScript.brief.md) | no |  |  | Optional MScript filter evaluated against the fence record at crossing time. |
| `condition` | [`MScript`](./MScript.brief.md) | no |  |  | Optional MScript condition evaluated against the full event payload (event + fence + crossing). |

## Constraints

`INVALID_ENUM_VALUE`

Messages and fixes: the full page.
