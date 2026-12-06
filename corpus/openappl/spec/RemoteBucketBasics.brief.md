# RemoteBucketBasics (brief)

**Level:** `section` · **Family:** [RemoteBucket](../ontology/families.md#remotebucket) (domain `Service`)

Full page: [RemoteBucketBasics.md](./RemoteBucketBasics.md) · Ontology: [RemoteBucketBasics in Part 1](../ontology/RemoteBucketBasics.md)

Core settings for the remote bucket including its name, description, size limits, allowed file types, and antivirus scanning.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | Unique bucket identifier within the service. |
| `description` | `Text` | yes |  |  | Human-readable description of what this bucket stores (e.g., 'Product images', 'User documents', 'Video uploads'). |
| `maxFileSizeMb` | `Integer` | no | `100` |  | Maximum allowed file size in megabytes. |
| `allowedMimeTypes` | `String` | no |  |  | Comma-separated list of allowed MIME types (e.g., 'image/png,image/jpeg,application/pdf'). |
| `virusScan` | `Boolean` | no | `false` |  | When true, every uploaded file is scanned by ClamAV (configured under projectSettings.clamAvSettings, defaults to the platform ClamAV REST service, the field's |
| `virusScanMode` | `BucketVirusScanMode` | no |  | `block`, `quarantine` | How the upload route responds when ClamAV reports an infection - for a RemoteBucket this is a property of that route, because the bytes never enter a row (see |
| `onScanUnavailable` | `BucketScanUnavailablePolicy` | no | `null` | `continue`, `error` | Per-bucket override of projectSettings.clamAvSettings.onScanUnavailable for an upload whose scan could not RUN: 'error' refuses it with 503 |
| `imageVariants` | [`ImageVariant`](./ImageVariant.brief.md)[] | no |  |  | Resized copies (thumbnails, previews) the bucket creates for every image it stores. |
| `allowPresignedUpload` | `Boolean` | no | `false` |  | Explicit opt-in to emit /upload-url when effective virusScan is enabled. |
| `serveActiveInline` | `Boolean` | no | `false` |  | Explicit opt-in for inline active content, default false. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`, `DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
