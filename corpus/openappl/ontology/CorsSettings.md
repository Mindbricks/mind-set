# CorsSettings

**Level:** `section` · **Family:** [ProjectSettings](./families.md#projectsettings) (domain `Project`)

**Specification:** [CorsSettings in Part 2](../spec/CorsSettings.md)

Defines which browser origins may call the services cross-origin (CORS). A trusted origin is answered with credentials; any other origin gets no CORS headers and its preflight is refused (403); a service never answers an arbitrary origin with credentials. With useCorsControl false (the default) a service trusts only its own frontend: the FRONTEND_URL of its slot plus any ALLOWED_ORIGINS the deployer sets, and on the dev slot also http://localhost and http://127.0.0.1 on any port. On the test slot, without control, every other origin is answered with Access-Control-Allow-Origin * and without credentials, so a frontend that sends a bearer token works from any host while cookie-based cross-origin calls stay refused. A frontend served from another origin must be listed in ALLOWED_ORIGINS. With useCorsControl true, configuration.allowedOrigins replaces that set on the test, stage and prod slots.

## Contained in

- [ProjectSettings](./ProjectSettings.md) as `corsSettings`

Blueprint paths:

- `projectSettings.corsSettings`

## Contains

- `configuration`: [CorsSettingsConfig](./CorsSettingsConfig.md)

## References

None: no property names another pattern instance.

## Referenced by

No property of another pattern names this pattern.
