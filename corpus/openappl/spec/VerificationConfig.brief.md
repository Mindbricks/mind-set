# VerificationConfig (brief)

**Level:** `subsection` · **Family:** [VerificationServices](../ontology/families.md#verificationservices) (domain `ProjectAuthentication`)

Full page: [VerificationConfig.md](./VerificationConfig.md) · Ontology: [VerificationConfig in Part 1](../ontology/VerificationConfig.md)

Defines the configuration for verification flows, including password resets and two-factor authentication.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `subjectTemplate` | `Text` | no |  |  | Optional EJS subject for all six verification, password-reset and 2FA flows. |
| `resendTimeWindow` | `Integer` | no | `60` |  | Interval in seconds before the user can request another verification message. |
| `expireTimeWindow` | `Integer` | no | `86400` |  | Duration in seconds after which the verification link/code expires. |
| `verificationType` | `VerificationType` | no | `"byCode"` | `byLink`, `byCode` | Specifies whether verification is triggered by clicking a link or entering a code. |
| `verificationTemplate` | `Text` | yes |  |  | An ejs template source to render the message that will be sent to the user for the verification process. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `VERIFICATION_SUBJECT_SECRET_CODE`

Messages and fixes: the full page.
