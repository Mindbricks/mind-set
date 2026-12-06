# ClamAvSettings (brief)

**Level:** `section` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

Full page: [ClamAvSettings.md](./ClamAvSettings.md) · Ontology: [ClamAvSettings in Part 1](../ontology/ClamAvSettings.md)

Settings for the ClamAV scanner that checks files uploaded through DbBucket / NativeBucket / RemoteBucket when bucket.virusScan is true.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `scanner` | `ClamAvScanner` | no | `null` | `platform`, `custom` | Which ClamAV scanner checks bucket uploads. 'platform' is the hosting platform's ClamAV REST service; 'custom' is your own scanner and requires |
| `onScanUnavailable` | `BucketScanUnavailablePolicy` | no | `null` | `continue`, `error` | Project default for an upload whose scan could not RUN (scanner unreachable, timed out, an unreadable answer); a detection always blocks or quarantines. 'error' |
| `useClamAv` | `Boolean` | yes |  |  | Deprecated alias of scanner, kept so deployed blueprints keep building: true means scanner 'custom'; scanner 'platform' together with true is refused |
| `configuration` | [`ClamAvSettingsConfig`](./ClamAvSettingsConfig.brief.md) | no |  |  | Connection details for the ClamAV scanner (REST endpoint or clamd daemon). |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `CLAMAV_SCANNER_CONFLICT`

Messages and fixes: the full page.
