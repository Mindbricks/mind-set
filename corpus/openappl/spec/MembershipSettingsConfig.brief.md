# MembershipSettingsConfig (brief)

**Level:** `subsection` · **Family:** [ObjectSettings](../ontology/families.md#objectsettings) (domain `DataObject`)

Full page: [MembershipSettingsConfig.md](./MembershipSettingsConfig.md) · Ontology: [MembershipSettingsConfig in Part 1](../ontology/MembershipSettingsConfig.md)

Configuration settings for membership-based access control of a data object.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `membershipObjectName` | [`DataObjectName`](./DataObjectName.brief.md) | yes |  |  | Specifies the name of the external data object used to manage membership. |
| `membershipObjectIdProperty` | [`PropRefer`](./PropRefer.brief.md) | yes |  |  | The field name in the membership object that refers back to this data object (e.g., organizationId). |
| `membershipUserIdProperty` | [`PropRefer`](./PropRefer.brief.md) | yes |  |  | The field name in the membership object that refers to the user who holds membership. |
| `membershipStatusCheck` | [`MScript`](./MScript.brief.md) | no |  |  | OPTIONAL extra validity filter on a membership row, and a QUERY FILTER rather than a row test — it is folded into the membership lookup itself (`$and`-ed onto |
| `roleField` | [`PropRefer`](./PropRefer.brief.md) | no | `null` |  | OPTIONAL (ADR-native-permission-system §9.3). |
| `rolePermissions` | [`MembershipRolePermission`](./MembershipRolePermission.brief.md)[] | no |  |  | OPTIONAL (ADR-native-permission-system §9.3). |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_DATA_OBJECT_NAME_FORMAT`, `INVALID_PROP_REFER_FORMAT`, `DUPLICATE_ASSET_NAME`, `MEMBERSHIP_ROLE_PERMISSION_UNKNOWN_PERMISSION`, `MEMBERSHIP_ROLE_PERMISSION_UNKNOWN_ROLE`, `MEMBERSHIP_STATUS_CHECK_NOT_A_FILTER`

Messages and fixes: the full page.
