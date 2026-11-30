# BasicProjectSettings (brief)

**Level:** `section` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

Full page: [BasicProjectSettings.md](./BasicProjectSettings.md) · Ontology: [BasicProjectSettings in Part 1](../ontology/BasicProjectSettings.md)

Defines the basic settings of your OpenAPPL project, including its identity, descriptive metadata, environment variables, and current lifecycle stage.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | The short name of the project. |
| `fullname` | `String` | yes |  |  | The full, descriptive name of the project. |
| `description` | `Text` | no |  |  | A long-form description of the project. |
| `avatar` | `String` | no |  |  | A URL to the project's avatar icon. |
| `frontendDocument` | `Text` | no |  |  | A text based information to inform the frontend developer or frontend AI agent about the general UX behaviour of the application based on user stories and use |
| `hasAuthentication` | `Boolean` | no | `true` |  | Project authentication intent, declared default true. |
| `ignoreDeploymentSpecificFiles` | `Boolean` | no | `false` |  | Use this in your custom deployment not to generate auto-deployemnt specific files so you can integrate your own files to your repository. |
| `explicitMode` | `Boolean` | no | `true` |  | Project-wide pattern mode — always `true` in this framework (the only mode). |
| `customVariables` | [`DataMapSimpleItem`](./DataMapSimpleItem.brief.md)[] | no |  |  | Key-value pairs defining custom environment variables for the project. |
| `frontendUrl` | [`FrontendUrl`](./FrontendUrl.brief.md) | no |  |  | Per-environment base URLs for the frontend application. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`, `INVALID_URL`, `DUPLICATE_ASSET_NAME`, `RESERVED_ENV_NAME`

Messages and fixes: the full page.
