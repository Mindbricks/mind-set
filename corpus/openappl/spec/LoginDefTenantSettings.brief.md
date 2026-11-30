# LoginDefTenantSettings (brief)

**Level:** `section` · **Family:** [LoginDefinition](../ontology/families.md#logindefinition) (domain `ProjectAuthentication`)

Full page: [LoginDefTenantSettings.md](./LoginDefTenantSettings.md) · Ontology: [LoginDefTenantSettings in Part 1](../ontology/LoginDefTenantSettings.md)

Specifies how tenant-based access control is structured for multi-tenant projects.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `useMultiTenantFeature` | `Boolean` | yes |  |  | Enable this if the project requires multi-tenant architecture. |
| `configuration` | [`LoginDefTenantSettingsConfig`](./LoginDefTenantSettingsConfig.brief.md) | no |  |  | The configuration object for tenant settings. |

## Constraints

`REQUIRED_FIELD_MISSING`

Messages and fixes: the full page.
