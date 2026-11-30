# JWTAuth (brief)

**Level:** `section` · **Family:** [AuthBasics](../ontology/families.md#authbasics) (domain `ProjectAuthentication`)

Full page: [JWTAuth.md](./JWTAuth.md) · Ontology: [JWTAuth in Part 1](../ontology/JWTAuth.md)

Defines the configuration for JWT-based authentication, where the project issues and verifies its own JSON Web Tokens.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `useJWTForAuthentication` | `Boolean` | no | `true` |  | Enables project JWT user-token session resolution, default true. |
| `configuration` | [`JWTAuthConfig`](./JWTAuthConfig.brief.md) | no |  |  | The configuration object for JWT authentication. |

## Constraints

No rule beyond the property types is attributed to this pattern.
