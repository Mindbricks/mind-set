# ApiApprovalRequirement (brief)

**Level:** `subsection` · **Family:** [BusinessApiBasics](../ontology/families.md#businessapibasics) (domain `BusinessApi`)

Full page: [ApiApprovalRequirement.md](./ApiApprovalRequirement.md) · Ontology: [ApiApprovalRequirement in Part 1](../ontology/ApiApprovalRequirement.md)

The step-up approval requirement of one Business API: the channel of its one-time code, the input binding, the code lifetime and the action text the message shows.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `channel` | `ApiApprovalChannel` | no | `"email"` | `email`, `mobile` | Where the code is sent: `email` (the caller's verified email) or `mobile` (the caller's verified mobile, by SMS). |
| `bindInput` | `Boolean` | no | `true` |  | When true (the default), the approval is bound to the api's declared request parameters: the retry must carry the same values, or it is refused 403 |
| `expireTimeWindow` | `Integer` | no |  |  | How long the code stays valid, in seconds. |
| `actionName` | `String` | no |  |  | A short name of the operation the user approves (at most 64 characters), shown in the approval message and returned in the challenge. |
| `actionDescription` | `String` | no |  |  | An optional longer description of the operation (at most 256 characters), shown in the approval message and returned in the challenge. |

## Constraints

`INVALID_ENUM_VALUE`

Messages and fixes: the full page.
