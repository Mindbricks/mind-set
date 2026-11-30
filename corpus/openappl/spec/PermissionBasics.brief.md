# PermissionBasics (brief)

**Level:** `section` · **Family:** [AccessControl](../ontology/families.md#accesscontrol) (domain `ProjectAuthentication`)

Full page: [PermissionBasics.md](./PermissionBasics.md) · Ontology: [PermissionBasics in Part 1](../ontology/PermissionBasics.md)

Defines the foundational permission model of the project.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `pbacIsActive` | `Boolean` | yes |  |  | A boolean flag indicating whether Permission-Based Access Control (PBAC) is active for this project. |
| `configuration` | [`PermissionBasicsConfig`](./PermissionBasicsConfig.brief.md) | no |  |  | The configuration object for permission basics. |

## Constraints

`REQUIRED_FIELD_MISSING`

Messages and fixes: the full page.
