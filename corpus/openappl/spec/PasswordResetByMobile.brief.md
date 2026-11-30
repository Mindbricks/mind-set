# PasswordResetByMobile (brief)

**Level:** `section` · **Family:** [VerificationServices](../ontology/families.md#verificationservices) (domain `ProjectAuthentication`)

Full page: [PasswordResetByMobile.md](./PasswordResetByMobile.md) · Ontology: [PasswordResetByMobile in Part 1](../ontology/PasswordResetByMobile.md)

Configuration for enabling password reset via mobile.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `passwordResetByMobileIsActive` | `Boolean` | no | `false` |  | Activates or deactivates the password reset by mobile feature. |
| `configuration` | [`VerificationConfig`](./VerificationConfig.brief.md) | no | `{…}` |  | The configuration object for password reset by mobile. |

## Constraints

No rule beyond the property types is attributed to this pattern.
