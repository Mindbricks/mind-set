# LoginDefTenantSettingsConfig (brief)

**Level:** `subsection` · **Family:** [LoginDefinition](../ontology/families.md#logindefinition) (domain `ProjectAuthentication`)

Full page: [LoginDefTenantSettingsConfig.md](./LoginDefTenantSettingsConfig.md) · Ontology: [LoginDefTenantSettingsConfig in Part 1](../ontology/LoginDefTenantSettingsConfig.md)

Configuration details for tenant-based access control, including tenant registration, naming, and avatar script.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `tenantRegisterIsPublic` | `Boolean` | no | `true` |  | If true, any user can create a tenant. |
| `uniqueTenantName` | `Boolean` | no | `false` |  | If true, two active tenants may not share the same `name`, and the owner-provisioning APIs refuse a replay instead of minting a second tenant. |
| `tenantName` | `String` | yes |  |  | Defines the name of the tenant object in the system (e.g., 'client', 'organization', 'workspace'). |
| `tenantNameHeaderName` | `String` | no |  |  | Optional HTTP header name used to carry the tenant codename. |
| `tenantAutoAvatarScript` | [`MScript`](./MScript.brief.md) | no | `` "`https://gravatar.com/avatar/${LIB.common.md5(this.fullname… `` |  | An MScript expression that generates a default avatar for the tenant. |
| `compositeIndexSettings` | [`CompositeIndex`](./CompositeIndex.brief.md)[] | no |  |  | Composite indexes for the tenant object, for a tenant identity that is a PAIR of columns rather than a single name (e.g. `name` + a declared region property). |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`, `DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
