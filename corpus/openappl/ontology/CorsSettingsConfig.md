# CorsSettingsConfig

**Level:** `subsection` · **Family:** [ProjectSettings](./families.md#projectsettings) (domain `Project`)

**Specification:** [CorsSettingsConfig in Part 2](../spec/CorsSettingsConfig.md)

The origin allow-list used when useCorsControl is true. It replaces the default own-origin set, so list your frontend origin here too; localhost is not added under control. Subdomain trust (allowAllSubdomains) only ever reaches subdomains of a listed host, never its siblings or the parent domain.

## Contained in

- [CorsSettings](./CorsSettings.md) as `configuration`

## Contains

No other pattern: every property is a value or a reference.

## References

None: no property names another pattern instance.

## Referenced by

No property of another pattern names this pattern.
