# LoginDefinition (brief)

**Level:** `chapter` · **Family:** [LoginDefinition](../ontology/families.md#logindefinition) (domain `ProjectAuthentication`)

Full page: [LoginDefinition.md](./LoginDefinition.md) · Ontology: [LoginDefinition in Part 1](../ontology/LoginDefinition.md)

Defines the core login architecture of the project, including the user and tenant structures that underpin authentication and access.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `userSettings` | [`LoginDefUserSettings`](./LoginDefUserSettings.brief.md) | yes |  |  | Defines how the built-in user object is configured and authenticated within the project. |
| `tenantSettings` | [`LoginDefTenantSettings`](./LoginDefTenantSettings.brief.md) | no |  |  | Configuration for multi-tenant applications, including tenant object definitions and their relationship to users and user groups. |

## Constraints

`REQUIRED_FIELD_MISSING`

Messages and fixes: the full page.
