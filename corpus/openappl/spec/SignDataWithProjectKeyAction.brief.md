# SignDataWithProjectKeyAction (brief)

**Level:** `section` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [SignDataWithProjectKeyAction.md](./SignDataWithProjectKeyAction.md) · Ontology: [SignDataWithProjectKeyAction in Part 1](../ontology/SignDataWithProjectKeyAction.md)

**Extends:** [BusinessApiAction](./BusinessApiAction.brief.md)

Signs an arbitrary value with the project's Ed25519 private key and stores a verifiable envelope on the workflow context.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `inputData` | [`MScript`](./MScript.brief.md) | yes |  |  | An MScript expression that evaluates to the value being signed. |
| `contextPropertyName` | `String` | no |  |  | Context property to write the resulting envelope under. |

## Constraints

`REQUIRED_FIELD_MISSING`

Messages and fixes: the full page.

Example, migration and notes: the full page.
