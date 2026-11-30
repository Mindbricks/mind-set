# EventDataSettings (brief)

**Level:** `section` · **Family:** [EventNotification](../ontology/families.md#eventnotification) (domain `NotificationService`)

Full page: [EventDataSettings.md](./EventDataSettings.md) · Ontology: [EventDataSettings in Part 1](../ontology/EventDataSettings.md)

Defines how the event notification extracts and processes data from incoming Kafka messages.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `channel` | `String` | yes |  |  | The Kafka topic name that will trigger this notification. |
| `condition` | [`MScript`](./MScript.brief.md) | no |  |  | An optional MScript condition to determine whether the notification should be triggered, based on the incoming Kafka message payload. |
| `dataViewName` | `String` | no |  |  | The name of the data view to use when the data source is 'dataView'. |
| `dataViewIdPathInPayload` | `String` | no | `"id"` |  | The dot-path of the id used to fetch the data view document, resolved against the event RECORD (the unified event envelope's `data` — the same root |
| `includeData` | [`DataMapItem`](./DataMapItem.brief.md)[] | no |  |  | An optional list of key-value mappings to merge additional values into the notification metadata: each entry writes `metadata[name] = value`, where `value` |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`, `INVALID_DOT_PATH`, `DUPLICATE_ASSET_NAME`, `DATAVIEW_NOT_FOUND`, `NOTIF_INCLUDE_DATA_DUPLICATE_NAME`, `NOTIF_INCLUDE_DATA_NOT_EMITTED`, `NOTIF_INCLUDE_DATA_RESERVED_KEY`

Messages and fixes: the full page.
