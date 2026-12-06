# ServiceBasics (brief)

**Level:** `section` · **Family:** [ServiceSettings](../ontology/families.md#servicesettings) (domain `Service`)

Full page: [ServiceBasics.md](./ServiceBasics.md) · Ontology: [ServiceBasics in Part 1](../ontology/ServiceBasics.md)

Provides core identifiers and metadata for the service.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `id` | `String` | no |  |  | Unique identifier of the service, automatically managed within the project. |
| `name` | `String` | yes |  |  | Service name used for naming files, folders, endpoints, and routes. |
| `description` | `Text` | no |  |  | A clear, human-readable explanation of what the service does. |
| `frontendDocument` | `Text` | no |  |  | A text based information to inform the frontend developer or frontend AI agent about the service specific UX behaviour of the service logic based on user |
| `isStub` | `Boolean` | no | `false` |  | Declares the service an intentional stub: a declared-but-not-yet-blueprinted placeholder that is empty by design (no data objects, no Business APIs). |
| `customVariables` | [`DataMapSimpleItem`](./DataMapSimpleItem.brief.md)[] | no |  |  | A list of custom key-value pairs that will be available to all scripts and functions within the service. |
| `packages` | [`Package`](./Package.brief.md)[] | no |  |  | A unified, language-agnostic list of third-party package dependencies for this service. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`, `DUPLICATE_ASSET_NAME`, `FRAMEWORK_MANAGED_NPM_PACKAGE`, `INVALID_NPM_PACKAGE_NAME`, `NON_LOWERCASE_NPM_PACKAGE_NAME`, `NPM_PACKAGE_NAME_IS_MODULE_ALIAS`, `NPM_PACKAGE_NOW_FRAMEWORK_MANAGED`, `PACKAGE_MANAGER_NOT_CONSUMED`, `RESERVED_ENV_NAME`, `RESERVED_SERVICE_SLUG`, `SERVICE_SLUG_COLLISION`

Messages and fixes: the full page.
