# EnterpriseIntegration (brief)

**Level:** `subsection` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

Full page: [EnterpriseIntegration.md](./EnterpriseIntegration.md) · Ontology: [EnterpriseIntegration in Part 1](../ontology/EnterpriseIntegration.md)

A named enterprise-platform integration.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | Unique integration identifier within the project. |
| `platform` | `EnterprisePlatformType` | no | `"salesforce"` | 9 values, see [EnterprisePlatformType](./EnterpriseIntegration.md#enterpriseplatformtype) | The enterprise platform this integration connects to. |
| `configuration` | [`DataMapSimpleItem`](./DataMapSimpleItem.brief.md)[] | no |  |  | Free-form key/value list of platform-specific credentials and connection settings. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`, `DUPLICATE_ASSET_NAME`, `UNIQUE_ENTERPRISE_INTEGRATION_NAME`

Messages and fixes: the full page.
