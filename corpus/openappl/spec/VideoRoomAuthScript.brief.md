# VideoRoomAuthScript (brief)

**Level:** `subsection` · **Family:** [VideoRoom](../ontology/families.md#videoroom) (domain `Service`)

Full page: [VideoRoomAuthScript.md](./VideoRoomAuthScript.md) · Ontology: [VideoRoomAuthScript in Part 1](../ontology/VideoRoomAuthScript.md)

An MScript-based authorization source for video room access, evaluated with 'user' (session data) and 'room' (room record) as context variables.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | Unique identifier for this authorization script. |
| `script` | [`MScript`](./MScript.brief.md) | yes |  |  | MScript expression that must evaluate to a boolean. |
| `roomRole` | `String` | no |  |  | The roomRole assigned to the user if this script returns true. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
