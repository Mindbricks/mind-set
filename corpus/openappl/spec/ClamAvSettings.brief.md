# ClamAvSettings (brief)

**Level:** `section` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

Full page: [ClamAvSettings.md](./ClamAvSettings.md) · Ontology: [ClamAvSettings in Part 1](../ontology/ClamAvSettings.md)

Settings for the ClamAV scanner that checks files uploaded through DbBucket / NativeBucket / RemoteBucket when bucket.virusScan is true.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `useClamAv` | `Boolean` | yes |  |  | When true, the generator writes this connection into the env files of every service with a virus-scanning bucket. |
| `configuration` | [`ClamAvSettingsConfig`](./ClamAvSettingsConfig.brief.md) | no |  |  | Connection details for the ClamAV scanner (REST endpoint or clamd daemon). |

## Constraints

`REQUIRED_FIELD_MISSING`

Messages and fixes: the full page.
