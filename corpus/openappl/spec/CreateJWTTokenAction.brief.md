# CreateJWTTokenAction (brief)

**Level:** `section` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [CreateJWTTokenAction.md](./CreateJWTTokenAction.md) · Ontology: [CreateJWTTokenAction in Part 1](../ontology/CreateJWTTokenAction.md)

**Extends:** [BusinessApiAction](./BusinessApiAction.brief.md)

Generates a signed JWT token from a given payload.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `JWTKey` | [`MScript`](./MScript.brief.md) | yes |  |  | An MScript expression that defines the value of the JWT key to sign the payload. |
| `payload` | [`MScript`](./MScript.brief.md) | yes |  |  | An MScript expression that defines the object payload to be encoded inside the JWT. |

## Constraints

`REQUIRED_FIELD_MISSING`, `JWT_KEY_REQUIRED`, `JWT_PAYLOAD_REQUIRED`

Messages and fixes: the full page.

Example, migration and notes: the full page.
