# HubRoomSettings (brief)

**Level:** `section` · **Family:** [RealtimeHub](../ontology/families.md#realtimehub) (domain `Service`)

Full page: [HubRoomSettings.md](./HubRoomSettings.md) · Ontology: [HubRoomSettings in Part 1](../ontology/HubRoomSettings.md)

Configures how rooms are managed and who can join them.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `roomDataObject` | [`LocalDataObjectName`](./LocalDataObjectName.brief.md) | yes |  |  | Name of the existing DataObject that represents rooms in this hub. |
| `roomEligibility` | [`MScript`](./MScript.brief.md) | no |  |  | MScript condition evaluated against the room record (fetched from Elasticsearch) BEFORE any authorization. |
| `absoluteRoles` | `String`[] | no |  |  | List of role names (from session.roleId) that bypass ALL authorization checks. |
| `checkRoles` | `String`[] | no |  |  | List of role names that are REQUIRED to proceed to auth sources. |
| `checkScript` | [`MScript`](./MScript.brief.md) | no |  |  | MScript condition evaluated after checkRoles and before authSources. |
| `authSources` | [`HubAuthSource`](./HubAuthSource.brief.md)[] | no |  |  | Ordered array of DataObject-based authorization sources. |
| `authScripts` | [`HubAuthScript`](./HubAuthScript.brief.md)[] | no |  |  | Ordered array of MScript-based authorization sources. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`, `INVALID_LOCAL_DATA_OBJECT_NAME_FORMAT`, `DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
