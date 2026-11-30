# SSOAuth (brief)

**Level:** `section` · **Family:** [AuthBasics](../ontology/families.md#authbasics) (domain `ProjectAuthentication`)

Full page: [SSOAuth.md](./SSOAuth.md) · Ontology: [SSOAuth in Part 1](../ontology/SSOAuth.md)

Retained Single Sign-On (SSO) configuration schema.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `useSSOForAuthentication` | `Boolean` | yes |  |  | Keep false. |
| `configuration` | [`SSOAuthConfig`](./SSOAuthConfig.brief.md) | no |  |  | The configuration object for the SSO provider. |

## Constraints

`REQUIRED_FIELD_MISSING`, `SSO_CONFIG_MISSING`, `SSO_NOT_SUPPORTED`

Messages and fixes: the full page.
