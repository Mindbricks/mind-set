# RefreshTokenSettings (brief)

**Level:** `section` · **Family:** [AuthBasics](../ontology/families.md#authbasics) (domain `ProjectAuthentication`)

Full page: [RefreshTokenSettings.md](./RefreshTokenSettings.md) · Ontology: [RefreshTokenSettings in Part 1](../ontology/RefreshTokenSettings.md)

Configures opt-in refresh tokens for the auth service.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `useRefreshToken` | `Boolean` | no | `false` |  | Enable refresh tokens. |
| `refreshTokenTTLDays` | `Integer` | no | `30` |  | How many days a refresh token stays valid, counted from the moment it is issued. |
| `rotationGraceSeconds` | `Integer` | no | `60` |  | Seconds a just-retired refresh token is still accepted after rotation. |

## Constraints

No rule beyond the property types is attributed to this pattern.
