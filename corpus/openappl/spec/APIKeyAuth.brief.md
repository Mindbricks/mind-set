# APIKeyAuth (brief)

**Level:** `section` · **Family:** [AuthBasics](../ontology/families.md#authbasics) (domain `ProjectAuthentication`)

Full page: [APIKeyAuth.md](./APIKeyAuth.md) · Ontology: [APIKeyAuth in Part 1](../ontology/APIKeyAuth.md)

Enables API key authentication for the project.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `useAPIKeyForAuthentication` | `Boolean` | yes |  |  | Enable or disable API key authentication for this project. |
| `configuration` | [`APIKeyAuthConfig`](./APIKeyAuthConfig.brief.md) | no |  |  | Configuration for API key behavior, required when useAPIKeyForAuthentication is true (a null configuration is refused with REQUIRED_FIELD_MISSING). |

## Constraints

`REQUIRED_FIELD_MISSING`

Messages and fixes: the full page.
