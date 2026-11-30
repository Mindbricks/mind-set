# ReadJwtTokenAction (brief)

**Level:** `section` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [ReadJwtTokenAction.md](./ReadJwtTokenAction.md) · Ontology: [ReadJwtTokenAction in Part 1](../ontology/ReadJwtTokenAction.md)

**Extends:** [BusinessApiAction](./BusinessApiAction.brief.md)

Defines a read jwt token operation from either context, session or request and write its payload to the context with the contextPropertyName after validating it.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `readTokenFrom` | [`MScript`](./MScript.brief.md) | yes |  |  | An MScript value that evaluates to the encoded JWT string. |
| `jwtKey` | [`MScript`](./MScript.brief.md) | yes |  |  | An MScript value that evaluates to the Jwt key to validate the token signature. |
| `isRequired` | `Boolean` | yes |  |  | A Boolean value to define if the token is required. |
| `statusCheck` | [`MScript`](./MScript.brief.md) | no |  |  | An optional check script that runs after the signature is verified and before the payload is written to the context, so it cannot read the payload |

## Constraints

`REQUIRED_FIELD_MISSING`, `JWT_KEY_REQUIRED`, `JWT_READ_TOKEN_FROM_REQUIRED`

Messages and fixes: the full page.

Example, migration and notes: the full page.
