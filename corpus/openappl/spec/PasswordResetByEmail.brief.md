# PasswordResetByEmail (brief)

**Level:** `section` · **Family:** [VerificationServices](../ontology/families.md#verificationservices) (domain `ProjectAuthentication`)

Full page: [PasswordResetByEmail.md](./PasswordResetByEmail.md) · Ontology: [PasswordResetByEmail in Part 1](../ontology/PasswordResetByEmail.md)

Configuration for enabling password reset via email.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `passwordResetByEmailIsActive` | `Boolean` | no | `false` |  | Activates or deactivates the password reset by email feature. |
| `configuration` | [`VerificationConfig`](./VerificationConfig.brief.md) | no | `{…}` |  | The configuration object for password reset by email. |

## Constraints

No rule beyond the property types is attributed to this pattern.
