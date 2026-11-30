# ListMembershipFilter (brief)

**Level:** `subsection` · **Family:** [BusinessApiQuery](../ontology/families.md#businessapiquery) (domain `BusinessApi`)

Full page: [ListMembershipFilter.md](./ListMembershipFilter.md) · Ontology: [ListMembershipFilter in Part 1](../ontology/ListMembershipFilter.md)

A settings object to add a membership filter to the WHERE clause of the list.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | A human readable and source-code safe to define the membership filter. |
| `dataObjectName` | [`DataObjectName`](./DataObjectName.brief.md) | yes |  |  | The name of the data object whose membership configuration should be used to validate access. |
| `objectKeyIdField` | [`PropRefer`](./PropRefer.brief.md) | yes |  |  | An property reference that returns the ID of the object from the expected list item whose membership should be checked. |
| `userKey` | [`MScript`](./MScript.brief.md) | yes |  |  | An MScript expression that returns the user ID to check against the target object’s membership configuration. |
| `checkFor` | [`MScript`](./MScript.brief.md) | no |  |  | An optional MScript expression to validate specific aspects of the membership (such as role or permissions). |
| `condition` | [`MScript`](./MScript.brief.md) | no |  |  | An optional MScript expression that skips the membership check entirely if it evaluates to false. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`, `INVALID_DATA_OBJECT_NAME_FORMAT`, `INVALID_PROP_REFER_FORMAT`

Messages and fixes: the full page.
