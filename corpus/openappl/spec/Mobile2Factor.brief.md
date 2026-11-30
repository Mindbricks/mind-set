# Mobile2Factor (brief)

**Level:** `section` · **Family:** [VerificationServices](../ontology/families.md#verificationservices) (domain `ProjectAuthentication`)

Full page: [Mobile2Factor.md](./Mobile2Factor.md) · Ontology: [Mobile2Factor in Part 1](../ontology/Mobile2Factor.md)

Configuration for mobile-based two-factor authentication.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `mobile2FactorIsActive` | `Boolean` | no | `false` |  | Enables or disables two-factor authentication via mobile. |
| `configuration` | [`VerificationConfig`](./VerificationConfig.brief.md) | no | `{…}` |  | The configuration object for mobile-based two-factor authentication. |

## Constraints

No rule beyond the property types is attributed to this pattern.
