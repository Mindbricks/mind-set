# MobileVerification (brief)

**Level:** `section` · **Family:** [VerificationServices](../ontology/families.md#verificationservices) (domain `ProjectAuthentication`)

Full page: [MobileVerification.md](./MobileVerification.md) · Ontology: [MobileVerification in Part 1](../ontology/MobileVerification.md)

Defines the settings for verifying a user's mobile number.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `mobileVerificationIsActive` | `Boolean` | no | `false` |  | Enables or disables mobile verification. |
| `configuration` | [`VerificationConfig`](./VerificationConfig.brief.md) | no | `{…}` |  | The configuration object for mobile verification. |

## Constraints

No rule beyond the property types is attributed to this pattern.
