# JWTAuthConfig (brief)

**Level:** `subsection` · **Family:** [AuthBasics](../ontology/families.md#authbasics) (domain `ProjectAuthentication`)

Full page: [JWTAuthConfig.md](./JWTAuthConfig.md) · Ontology: [JWTAuthConfig in Part 1](../ontology/JWTAuthConfig.md)

Defines the configuration details for JWT-based authentication.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `tokenPeriodInDays` | `Integer` | no | `30` |  | Specifies the lifespan of each JWT token, in days. |
| `sessionCookieMaxAgeDays` | `Integer` | no |  |  | How long the browser session COOKIE is allowed to live, in days. |

## Constraints

No rule beyond the property types is attributed to this pattern.
