# PermissionBasicsConfig (brief)

**Level:** `subsection` · **Family:** [AccessControl](../ontology/families.md#accesscontrol) (domain `ProjectAuthentication`)

Full page: [PermissionBasicsConfig.md](./PermissionBasicsConfig.md) · Ontology: [PermissionBasicsConfig in Part 1](../ontology/PermissionBasicsConfig.md)

Configuration details for permission basics, including permission groups.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `permissionGroups` | [`PermissionGroup`](./PermissionGroup.brief.md)[] | no |  |  | An array of PermissionGroup objects that define the named permissions of the project grouped under logical categories. |

## Constraints

`DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
