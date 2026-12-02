# ValidationAction (brief)

**Level:** `section` · **Family:** [BuiltInApiCheck](../ontology/families.md#builtinapicheck) (domain `ProjectAuthentication`)

Full page: [ValidationAction.md](./ValidationAction.md) · Ontology: [ValidationAction in Part 1](../ontology/ValidationAction.md)

**Extends:** [BusinessApiAction](./BusinessApiAction.brief.md)

Defines a flexible business rule that performs a dynamic condition check during Business API execution.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `description` | `Text` | yes |  |  | A short, human-readable description explaining the intent of the validation—such as 'User must be active subscriber', 'Quota must not be exceeded', or 'Document |
| `shouldBeTrue` | `Boolean` | no | `true` |  | Indicates the expected outcome of the validation logic. |
| `checkType` | `ApiCheckType` | no | `"liveCheck"` | `storedCheck`, `liveCheck` | Specifies how the result of the validation is handled. |
| `validationScript` | [`MScript`](./MScript.brief.md) | yes |  |  | An MScript expression that returns a boolean value based on current API context. |
| `errorMessage` | `String` | no |  |  | Message returned to the client if the validation fails and `checkType` is `liveCheck`. |
| `errorStatus` | `ErrorStatus` | no | `"400"` | 9 values, see [ErrorStatus](./ValidationAction.md#errorstatus) | The HTTP status code to return when the validation fails and `checkType` is set to `liveCheck`. |
| `errorMessageScript` | [`MScript`](./MScript.brief.md) | no | `null` |  | An optional MScript expression that COMPUTES the refusal message. |
| `errorCode` | `String` | no | `null` |  | The machine-readable code of the refusal, for a client that branches on the reason without parsing the message, e.g. `OUT_OF_DATA_SCOPE` or `NOT_A_PICK_FACE`. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `VALIDATION_ERROR_CODE_INVALID`

Messages and fixes: the full page.

Example, migration and notes: the full page.
