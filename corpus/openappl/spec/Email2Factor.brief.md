# Email2Factor (brief)

**Level:** `section` · **Family:** [VerificationServices](../ontology/families.md#verificationservices) (domain `ProjectAuthentication`)

Full page: [Email2Factor.md](./Email2Factor.md) · Ontology: [Email2Factor in Part 1](../ontology/Email2Factor.md)

Configuration for email-based two-factor authentication.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `email2FactorIsActive` | `Boolean` | no | `false` |  | Enables or disables two-factor authentication via email. |
| `configuration` | [`VerificationConfig`](./VerificationConfig.brief.md) | no | `{…}` |  | The configuration object for email-based two-factor authentication. |

## Constraints

No rule beyond the property types is attributed to this pattern.
