# VideoRoomSettings (brief)

**Level:** `section` · **Family:** [VideoRoom](../ontology/families.md#videoroom) (domain `Service`)

Full page: [VideoRoomSettings.md](./VideoRoomSettings.md) · Ontology: [VideoRoomSettings in Part 1](../ontology/VideoRoomSettings.md)

Binds the video room to an existing DataObject and configures who may join and with which roomRole.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `roomDataObject` | [`LocalDataObjectName`](./LocalDataObjectName.brief.md) | yes |  |  | Name of the existing DataObject that represents rooms of this video room. |
| `roomEligibility` | [`MScript`](./MScript.brief.md) | no |  |  | MScript condition evaluated against the room record BEFORE any authorization. |
| `absoluteRoles` | `String`[] | no |  |  | List of role names (from session.roleId) that bypass ALL authorization checks. |
| `checkRoles` | `String`[] | no |  |  | List of role names REQUIRED to proceed to auth sources. |
| `checkScript` | [`MScript`](./MScript.brief.md) | no |  |  | MScript condition evaluated after checkRoles and before authSources. |
| `authSources` | [`VideoRoomAuthSource`](./VideoRoomAuthSource.brief.md)[] | no |  |  | Ordered array of DataObject-based authorization sources. |
| `authScripts` | [`VideoRoomAuthScript`](./VideoRoomAuthScript.brief.md)[] | no |  |  | Ordered array of MScript-based authorization sources, checked after authSources if none matched. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`, `INVALID_LOCAL_DATA_OBJECT_NAME_FORMAT`, `DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
