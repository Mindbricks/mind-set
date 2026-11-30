# CorsSettings (brief)

**Level:** `section` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

Full page: [CorsSettings.md](./CorsSettings.md) · Ontology: [CorsSettings in Part 1](../ontology/CorsSettings.md)

Defines which browser origins may call the services cross-origin (CORS).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `useCorsControl` | `Boolean` | yes |  |  | When true, the test, stage and prod slots trust exactly configuration.allowedOrigins (and their subdomains when allowAllSubdomains is true). |
| `configuration` | [`CorsSettingsConfig`](./CorsSettingsConfig.brief.md) | no |  |  | The configuration object for the CORS settings. |

## Constraints

`REQUIRED_FIELD_MISSING`

Messages and fixes: the full page.
