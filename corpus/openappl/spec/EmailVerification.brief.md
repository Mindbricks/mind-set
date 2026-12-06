# EmailVerification (brief)

**Level:** `section` · **Family:** [VerificationServices](../ontology/families.md#verificationservices) (domain `ProjectAuthentication`)

Full page: [EmailVerification.md](./EmailVerification.md) · Ontology: [EmailVerification in Part 1](../ontology/EmailVerification.md)

Defines the settings for verifying a user's email address.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `emailVerificationIsActive` | `Boolean` | no | `false` |  | Enables or disables email verification. |
| `configuration` | [`VerificationConfig`](./VerificationConfig.brief.md) | no | `{…}` |  | The configuration object for email verification. |

## Constraints

No rule beyond the property types is attributed to this pattern.
