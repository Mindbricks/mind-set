# OAuthIdentityGrant (brief)

**Level:** `section` · **Family:** [OAuthFlow](../ontology/families.md#oauthflow) (domain `Service`)

Full page: [OAuthIdentityGrant.md](./OAuthIdentityGrant.md) · Ontology: [OAuthIdentityGrant in Part 1](../ontology/OAuthIdentityGrant.md)

A single identity grant on an OAuthFlow: the provider VERIFIES `identity` (a user verification column) when `condition` (a JS expression over the normalized OAuth `profile`) is truthy.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `identity` | `String` | yes |  |  | The user verification column this grant marks true when satisfied (e.g. 'emailVerified', 'mobileVerified'; future KYC providers: 'realNameVerified'). |
| `condition` | `String` | yes |  |  | A JS boolean expression over the normalized OAuth `profile` (e.g. "profile.emailVerified === true"). |

## Constraints

`REQUIRED_FIELD_MISSING`

Messages and fixes: the full page.
