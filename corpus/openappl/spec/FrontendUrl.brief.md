# FrontendUrl (brief)

**Level:** `subsection` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

Full page: [FrontendUrl.md](./FrontendUrl.md) · Ontology: [FrontendUrl in Part 1](../ontology/FrontendUrl.md)

Per-environment base URLs for the frontend application.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `dev` | `String` | no | `null` |  | Frontend base URL for local development environment. |
| `test` | `String` | no | `null` |  | Frontend base URL for the test/preview environment. |
| `stage` | `String` | no | `null` |  | Frontend base URL for the staging environment. |
| `prod` | `String` | no | `null` |  | Frontend base URL for the production environment. |

## Constraints

No rule beyond the property types is attributed to this pattern.
