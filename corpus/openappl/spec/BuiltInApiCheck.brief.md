# BuiltInApiCheck (brief)

**Level:** `chapter` · **Family:** [BuiltInApiCheck](../ontology/families.md#builtinapicheck) (domain `ProjectAuthentication`)

Full page: [BuiltInApiCheck.md](./BuiltInApiCheck.md) · Ontology: [BuiltInApiCheck in Part 1](../ontology/BuiltInApiCheck.md)

One validation check attached to a built-in auth API at one step of its workflow (see `authentication.builtInApiChecks`).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `apiName` | `String` | yes |  |  | The name of the built-in auth API the check attaches to, exactly as the auth service generates it (`createUser`, `updateUser`, `updateUserRole`, ...). |
| `workflowStep` | `String` | yes |  |  | The workflow step of that built-in API where the check runs, an `after<Step>` name of the API's crud type: the step names of `CreateBusinessWorkflow` |
| `validation` | [`ValidationAction`](./ValidationAction.brief.md) | yes |  |  | The `ValidationAction` to run. |

## Constraints

`REQUIRED_FIELD_MISSING`

Messages and fixes: the full page.
