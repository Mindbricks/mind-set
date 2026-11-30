# EnterpriseModelBasics (brief)

**Level:** `section` · **Family:** [EnterpriseModel](../ontology/families.md#enterprisemodel) (domain `EnterpriseHubConfig`)

Full page: [EnterpriseModelBasics.md](./EnterpriseModelBasics.md) · Ontology: [EnterpriseModelBasics in Part 1](../ontology/EnterpriseModelBasics.md)

Core settings for an EnterpriseModel (section).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | Unique model identifier within the project's enterpriseHub. |
| `integrationName` | `String` | yes |  |  | The connected integration this model binds to. |
| `description` | `Text` | no |  |  | Human-readable description of what this enterprise model covers. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
