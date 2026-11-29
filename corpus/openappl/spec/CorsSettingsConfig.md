# CorsSettingsConfig

**Level:** `subsection` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

**Ontology:** [CorsSettingsConfig in Part 1](../ontology/CorsSettingsConfig.md)

The origin allow-list used when useCorsControl is true. It replaces the default own-origin set, so list your frontend origin here too; localhost is not added under control. Subdomain trust (allowAllSubdomains) only ever reaches subdomains of a listed host, never its siblings or the parent domain.

## Properties

| Name | Type | Required | Default | Allowed values | Details | Description |
| --- | --- | --- | --- | --- | --- | --- |
| `allowedOrigins` | `String`[] | no |  |  | format [url](./value-formats.md#url) | The trusted origins, each a full http or https origin such as https://app.example.com or http://localhost:5173 (scheme, host and an optional port). A trailing slash is ignored; an entry with a path, a query, a wildcard or credentials is not an origin and is dropped at boot with a warning. |
| `allowAllSubdomains` | `Boolean` | no | `true` |  |  | When true (the default), a listed origin also trusts its own subdomains at the same scheme and port: https://app.example.com trusts https://eu.app.example.com, never a sibling such as https://other.example.com or the parent https://example.com. An IP address, a single-label host such as localhost, a domain the hosting platform shares between projects and a public suffix such as co.uk are matched exactly. Set false to trust the listed origins only. |

## Constraints

Property rules:

- `allowedOrigins` must be in the [`url`](./value-formats.md#url) format. (`INVALID_URL`)
