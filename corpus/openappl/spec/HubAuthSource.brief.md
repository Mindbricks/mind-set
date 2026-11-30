# HubAuthSource (brief)

**Level:** `subsection` · **Family:** [RealtimeHub](../ontology/families.md#realtimehub) (domain `Service`)

Full page: [HubAuthSource.md](./HubAuthSource.md) · Ontology: [HubAuthSource in Part 1](../ontology/HubAuthSource.md)

A DataObject-based authorization source for hub room access.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | Unique identifier for this authorization source. |
| `sourceObject` | [`DataObjectName`](./DataObjectName.brief.md) | yes |  |  | Name of the DataObject to query in Elasticsearch. |
| `userField` | [`PropRefer`](./PropRefer.brief.md) | yes | `null` |  | Property on the DataObject that holds the user identifier. |
| `roomField` | [`PropRefer`](./PropRefer.brief.md) | yes |  |  | Property on the DataObject that holds the room identifier. |
| `condition` | [`MScript`](./MScript.brief.md) | no |  |  | Optional MScript condition evaluated against the found record. |
| `hubRole` | `String` | no |  |  | The hub role assigned to the user if this source matches. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`, `INVALID_DATA_OBJECT_NAME_FORMAT`, `INVALID_PROP_REFER_FORMAT`

Messages and fixes: the full page.
