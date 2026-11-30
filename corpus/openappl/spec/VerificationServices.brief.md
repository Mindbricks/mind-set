# VerificationServices (brief)

**Level:** `chapter` · **Family:** [VerificationServices](../ontology/families.md#verificationservices) (domain `ProjectAuthentication`)

Full page: [VerificationServices.md](./VerificationServices.md) · Ontology: [VerificationServices in Part 1](../ontology/VerificationServices.md)

Defines user-related verification features such as password resets and two-factor authentication (2FA).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `verificationSettings` | [`VerificationSettings`](./VerificationSettings.brief.md) | yes |  |  | General options for all verifications. |
| `passwordResetByEmail` | [`PasswordResetByEmail`](./PasswordResetByEmail.brief.md) | no |  |  | Configures email-based password reset functionality. |
| `passwordResetByMobile` | [`PasswordResetByMobile`](./PasswordResetByMobile.brief.md) | no |  |  | Configures SMS-based password reset functionality. |
| `email2Factor` | [`Email2Factor`](./Email2Factor.brief.md) | no |  |  | Enables and configures two-factor authentication via email. |
| `mobile2Factor` | [`Mobile2Factor`](./Mobile2Factor.brief.md) | no |  |  | Enables and configures two-factor authentication via SMS. |
| `emailVerification` | [`EmailVerification`](./EmailVerification.brief.md) | no |  |  | Configures email verification flow, including delivery method (link or code), expiration, and resend timing. |
| `mobileVerification` | [`MobileVerification`](./MobileVerification.brief.md) | no |  |  | Configures mobile verification flow via SMS, with support for link-based or code-based confirmation. |

## Constraints

`REQUIRED_FIELD_MISSING`

Messages and fixes: the full page.
