# MembershipRolePermission (brief)

**Level:** `subsection` · **Family:** [ObjectSettings](../ontology/families.md#objectsettings) (domain `DataObject`)

Full page: [MembershipRolePermission.md](./MembershipRolePermission.md) · Ontology: [MembershipRolePermission in Part 1](../ontology/MembershipRolePermission.md)

A single CONFIG-ONLY membership-role-to-permission binding (ADR-native-permission-system §9.3).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `role` | `String` | yes |  |  | The membership role this binding grants permissions to. |
| `permissions` | `String`[] | no |  |  | The list of permission names this membership role grants on the scope object. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
