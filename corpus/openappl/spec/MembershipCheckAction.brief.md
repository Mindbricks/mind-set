# MembershipCheckAction (brief)

**Level:** `section` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [MembershipCheckAction.md](./MembershipCheckAction.md) · Ontology: [MembershipCheckAction in Part 1](../ontology/MembershipCheckAction.md)

**Extends:** [BusinessApiAction](./BusinessApiAction.brief.md)

Defines access control based on membership rules configured on a data object.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `dataObjectName` | [`DataObjectName`](./DataObjectName.brief.md) | yes |  |  | The name of the data object whose membership configuration should be used to validate access. |
| `objectKey` | [`MScript`](./MScript.brief.md) | yes |  |  | An MScript expression that returns the ID of the object whose membership should be checked. |
| `userKey` | [`MScript`](./MScript.brief.md) | yes |  |  | An MScript expression that returns the user ID to check against the target object’s membership configuration. |
| `requiredRoles` | `String`[] | no |  |  | OPTIONAL. |
| `checkFor` | [`MScript`](./MScript.brief.md) | no |  |  | OPTIONAL escape hatch for a membership condition that is not a role list — reach for `requiredRoles` first. |
| `checkType` | `ApiCheckType` | yes |  | `storedCheck`, `liveCheck` | Specifies whether this membership check should enforce access immediately (`liveCheck`) or simply write the result to context (`storedCheck`). |
| `errorMessage` | `String` | no |  |  | A message to display when the membership check fails. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`, `INVALID_DATA_OBJECT_NAME_FORMAT`, `DATA_OBJECT_NOT_FOUND`, `MEMBERSHIP_CHECK_CONDITION_AMBIGUOUS`, `MEMBERSHIP_CHECK_FOR_WRONG_RECEIVER`, `MEMBERSHIP_NOT_CONFIGURED`, `MEMBERSHIP_OBJECT_REF_NOT_CANONICAL`, `MEMBERSHIP_REQUIRED_ROLE_UNKNOWN`, `MEMBERSHIP_ROLE_FIELD_MISSING`, `MEMBERSHIP_ROLE_VOCABULARY_UNRESOLVED`

Messages and fixes: the full page.

Example, migration and notes: the full page.
