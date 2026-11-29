# CorsSettings

**Level:** `section` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

**Ontology:** [CorsSettings in Part 1](../ontology/CorsSettings.md)

**Activation:** the pattern is switched on by `useCorsControl`.

Defines which browser origins may call the services cross-origin (CORS). A trusted origin is answered with credentials; any other origin gets no CORS headers and its preflight is refused (403); a service never answers an arbitrary origin with credentials. With useCorsControl false (the default) a service trusts only its own frontend: the FRONTEND_URL of its slot plus any ALLOWED_ORIGINS the deployer sets, and on the dev slot also http://localhost and http://127.0.0.1 on any port. On the test slot, without control, every other origin is answered with Access-Control-Allow-Origin * and without credentials, so a frontend that sends a bearer token works from any host while cookie-based cross-origin calls stay refused. A frontend served from another origin must be listed in ALLOWED_ORIGINS. With useCorsControl true, configuration.allowedOrigins replaces that set on the test, stage and prod slots.

## Properties

| Name | Type | Required | Default | Allowed values | Details | Description |
| --- | --- | --- | --- | --- | --- | --- |
| `useCorsControl` | `Boolean` | yes |  |  |  | When true, the test, stage and prod slots trust exactly configuration.allowedOrigins (and their subdomains when allowAllSubdomains is true). When false (the default), a service trusts only its own frontend origin (FRONTEND_URL, plus ALLOWED_ORIGINS added at deploy time; http://localhost and http://127.0.0.1 on the dev slot), and on the test slot answers every other origin with * and no credentials. Neither value lets an arbitrary origin call the services with credentials. |
| `configuration` | [`CorsSettingsConfig`](./CorsSettingsConfig.md) | no |  |  |  | The configuration object for the CORS settings. Leave it null if useCorsControl is false. |

## Constraints

Property rules:

- `useCorsControl` must be present. Enforced only while `useCorsControl` is on. (`REQUIRED_FIELD_MISSING`)
