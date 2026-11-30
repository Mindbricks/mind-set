# VideoRoomAuthSource (brief)

**Level:** `subsection` · **Family:** [VideoRoom](../ontology/families.md#videoroom) (domain `Service`)

Full page: [VideoRoomAuthSource.md](./VideoRoomAuthSource.md) · Ontology: [VideoRoomAuthSource in Part 1](../ontology/VideoRoomAuthSource.md)

A DataObject-based authorization source for video room access.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | Unique identifier for this authorization source. |
| `sourceObject` | [`DataObjectName`](./DataObjectName.brief.md) | yes |  |  | Name of the DataObject to query. |
| `userField` | [`PropRefer`](./PropRefer.brief.md) | yes | `null` |  | Property on the DataObject that holds the user identifier, matched against the authenticated user's userId. |
| `roomField` | [`PropRefer`](./PropRefer.brief.md) | yes |  |  | Property on the DataObject that holds the room identifier, matched against the room's ID. |
| `condition` | [`MScript`](./MScript.brief.md) | no |  |  | Optional MScript condition evaluated against the found record. |
| `roomRole` | `String` | no |  |  | The roomRole assigned to the user if this source matches. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`, `INVALID_DATA_OBJECT_NAME_FORMAT`, `INVALID_PROP_REFER_FORMAT`

Messages and fixes: the full page.
