# ClamAvSettings

**Level:** `section` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

**Ontology:** [ClamAvSettings in Part 1](../ontology/ClamAvSettings.md)

**Activation:** the pattern is switched on by `useClamAv`.

Settings for the ClamAV scanner that checks files uploaded through DbBucket / NativeBucket / RemoteBucket when bucket.virusScan is true. With scanner 'platform' (the default) the runtime scanner uses the platform ClamAV REST service (POST `/api/v1/scan` on the default ClamAV host `clamav.mindbricks.com`, one file per request in the multipart field FILES, at most 100 MB per file). Use this block when you run your own ClamAV (a REST endpoint with the same contract, or a clamd daemon spoken to with INSTREAM), want to override the timeout, or want a default scan mode for buckets that don't set virusScanMode. The platform endpoint is plain HTTP as published: file bytes travel in clear text to that host.

## Properties

| Name | Type | Required | Default | Allowed values | Details | Description |
| --- | --- | --- | --- | --- | --- | --- |
| `scanner` | `ClamAvScanner` | no | `null` | `platform`, `custom` |  | Which ClamAV scanner checks bucket uploads. 'platform' is the hosting platform's ClamAV REST service; 'custom' is your own scanner and requires the configuration block. Null resolves to 'custom' when the deprecated useClamAv is true, otherwise to 'platform' (the default). The choice does not turn scanning on: each bucket opts in via bucketBasics.virusScan. |
| `onScanUnavailable` | `BucketScanUnavailablePolicy` | no | `null` | `continue`, `error` |  | Project default for an upload whose scan could not RUN (scanner unreachable, timed out, an unreadable answer); a detection always blocks or quarantines. 'error' refuses the upload with 503 VIRUS_SCAN_UNAVAILABLE and stores nothing (fail-closed). 'continue' accepts the file with the NON-terminal scan status 'unavailable' (never 'clean') and logs VirusScanSkipped; the bucket's admin-only rescan route (POST /bucket/{name}/rescan, /nativebucket/{name}/rescan for a NativeBucket) scans such files again later. A bucket's own bucketBasics.onScanUnavailable wins over this value. The resolved value is baked into the generated service per bucket and wins over the CLAMAV_ON_ERROR env var; when this field is set the generator also writes CLAMAV_ON_ERROR (error: reject, continue: skip) into all four env files of a service with a virus-scanning bucket. Null keeps the per-slot env defaults: prod reject, dev / test / stage skip. |
| `useClamAv` | `Boolean` | yes |  |  |  | Deprecated alias of scanner, kept so deployed blueprints keep building: true means scanner 'custom'; scanner 'platform' together with true is refused (CLAMAV_SCANNER_CONFLICT). With the custom scanner the generator writes this connection into the env files of every service with a virus-scanning bucket. It emits CLAMAV_PROTOCOL, then CLAMAV_BASE_URL (rest) or CLAMAV_HOST and CLAMAV_PORT (clamd), and CLAMAV_TIMEOUT_MS, on all four slots. A key already set is never overwritten, and a blueprint custom variable or per-env overlay row for CLAMAV_PROTOCOL, CLAMAV_HOST or CLAMAV_BASE_URL owns the transport in that slot: no protocol, url, host or port line is added beside it (a custom CLAMAV_HOST alone means clamd on that host). defaultMode is not emitted as an env var; it is resolved per bucket at design time. With the platform scanner nothing is emitted and the scanner uses REST against the platform ClamAV host. This flag does NOT enable scanning on buckets - each bucket must opt in via bucketBasics.virusScan. |
| `configuration` | [`ClamAvSettingsConfig`](./ClamAvSettingsConfig.md) | no |  |  |  | Connection details for the ClamAV scanner (REST endpoint or clamd daemon). Required when scanner is 'custom' (or the deprecated useClamAv is true); leave null for the platform scanner. |

## Constraints

Property rules:

- `useClamAv` must be present. Enforced only while `useClamAv` is on. (`REQUIRED_FIELD_MISSING`)
- `scanner`, `onScanUnavailable` must be one of the allowed values (compared case-insensitively). (`INVALID_ENUM_VALUE`)

Pattern rules:

| Code | Severity | Rule |
| --- | --- | --- |
| `CLAMAV_SCANNER_CONFLICT` | error | scanner 'platform' contradicts the deprecated useClamAv: true, which means scanner 'custom'. |
