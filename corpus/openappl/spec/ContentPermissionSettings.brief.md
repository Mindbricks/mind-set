# ContentPermissionSettings (brief)

**Level:** `section` · **Family:** [ContentModel](../ontology/families.md#contentmodel) (domain `Service`)

Full page: [ContentPermissionSettings.md](./ContentPermissionSettings.md) · Ontology: [ContentPermissionSettings in Part 1](../ontology/ContentPermissionSettings.md)

Editorial permissions of a content model, expressed over the project's user roles (session.roleId).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `publicRead` | `Boolean` | no | `true` |  | When true (default), published records are served by the delivery routes WITHOUT authentication (public website content). |
| `editRoles` | `String`[] | no |  |  | Roles allowed to create/update/delete content and items, reorder items and restore a version to draft. |
| `publishRoles` | `String`[] | no |  |  | Roles allowed to publish/unpublish/schedule/archive/restore (un-archive). |
| `absoluteRoles` | `String`[] | no |  |  | Role names that bypass all editorial permission checks. |

## Constraints

`INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
