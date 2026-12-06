# DbBucketBasics (brief)

**Level:** `section` · **Family:** [DbBucket](../ontology/families.md#dbbucket) (domain `Service`)

Full page: [DbBucketBasics.md](./DbBucketBasics.md) · Ontology: [DbBucketBasics in Part 1](../ontology/DbBucketBasics.md)

Core settings for the database bucket including its name, description, size limits, allowed file types, and antivirus scanning.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | Unique bucket identifier within the service. |
| `description` | `Text` | yes |  |  | Human-readable description of what this bucket stores (e.g., 'User avatar images', 'Product photos', 'Signed contracts'). |
| `maxFileSizeMb` | `Integer` | no | `10` |  | Maximum allowed file size in megabytes. |
| `allowedMimeTypes` | `String` | no |  |  | Comma-separated list of allowed MIME types (e.g., 'image/png,image/jpeg,application/pdf'). |
| `virusScan` | `Boolean` | no | `false` |  | When true, every uploaded file is scanned by ClamAV (configured under projectSettings.clamAvSettings, defaults to the platform ClamAV REST service at |
| `virusScanMode` | `BucketVirusScanMode` | no |  | `block`, `quarantine` | How a REJECTION is reported, and whether an infected file becomes a row at all. 'block' persists nothing: on the upload route the caller gets HTTP 422 |
| `onScanUnavailable` | `BucketScanUnavailablePolicy` | no | `null` | `continue`, `error` | Per-bucket override of projectSettings.clamAvSettings.onScanUnavailable for an upload whose scan could not RUN: 'error' refuses it with 503 |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
