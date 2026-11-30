# CorsSettingsConfig (brief)

**Level:** `subsection` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

Full page: [CorsSettingsConfig.md](./CorsSettingsConfig.md) · Ontology: [CorsSettingsConfig in Part 1](../ontology/CorsSettingsConfig.md)

The origin allow-list used when useCorsControl is true.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `allowedOrigins` | `String`[] | no |  |  | The trusted origins, each a full http or https origin such as https://app.example.com or http://localhost:5173 (scheme, host and an optional port). |
| `allowAllSubdomains` | `Boolean` | no | `true` |  | When true (the default), a listed origin also trusts its own subdomains at the same scheme and port: https://app.example.com trusts https://eu.app.example.com |

## Constraints

`INVALID_URL`

Messages and fixes: the full page.
