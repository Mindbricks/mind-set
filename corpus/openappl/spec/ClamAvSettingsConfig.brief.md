# ClamAvSettingsConfig (brief)

**Level:** `subsection` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

Full page: [ClamAvSettingsConfig.md](./ClamAvSettingsConfig.md) · Ontology: [ClamAvSettingsConfig in Part 1](../ontology/ClamAvSettingsConfig.md)

ClamAV connection configuration: protocol picks REST (url) or clamd INSTREAM (host:port), and scanTimeoutMs bounds every scan.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `protocol` | `ClamAvProtocol` | no |  | `rest`, `clamd` | How the scanner talks to ClamAV: 'rest' (POST <url>/api/v1/scan, multipart field FILES, one file per request) or 'clamd' (INSTREAM over TCP to host:port). |
| `url` | `String` | no | `"http://clamav.mindbricks.com"` |  | (rest) Base URL of the ClamAV REST service; the scanner posts to <url>/api/v1/scan. |
| `host` | `String` | no | `"clamav.mindbricks.com"` |  | (clamd) Hostname of a self-hosted ClamAV daemon spoken to with INSTREAM. |
| `port` | `Integer` | no | `3310` |  | (clamd) TCP port of the self-hosted ClamAV daemon (INSTREAM). |
| `scanTimeoutMs` | `Integer` | no | `30000` |  | Maximum time in milliseconds a scan may take (the whole HTTP call for rest, the socket session for clamd) before it is aborted. |
| `defaultMode` | `BucketVirusScanMode` | no | `"block"` | `block`, `quarantine` | Default scan mode applied to buckets whose virusScan=true but didn't specify a virusScanMode. 'block' rejects infected uploads with 422; 'quarantine' persists |

## Constraints

`INVALID_ENUM_VALUE`

Messages and fixes: the full page.
