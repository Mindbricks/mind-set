# OAuthFlow (brief)

**Level:** `chapter` · **Family:** [OAuthFlow](../ontology/families.md#oauthflow) (domain `Service`)

Full page: [OAuthFlow.md](./OAuthFlow.md) · Ontology: [OAuthFlow in Part 1](../ontology/OAuthFlow.md)

A declarative OAuth redirect flow hosted by the service.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `flowBasics` | [`OAuthFlowBasics`](./OAuthFlowBasics.brief.md) | yes |  |  | Provider binding, scopes, start/callback routes, completion topic and the register policy. |
| `grants` | [`OAuthIdentityGrant`](./OAuthIdentityGrant.brief.md)[] | no |  |  | Identity grants — which application user identities this provider VERIFIES. |

## Constraints

`REQUIRED_FIELD_MISSING`, `DUPLICATE_ASSET_NAME`, `OAUTH_EMAIL_VERIFIED_GRANT_NOT_CANONICAL`, `OAUTH_FLOW_HOST_COLUMNS_EXTRA_REQUIRED`, `OAUTH_FLOW_HOST_COLUMNS_MISSING`, `OAUTH_FLOW_SERVICE_UNSUPPORTED`

Messages and fixes: the full page.

Example, migration and notes: the full page.
