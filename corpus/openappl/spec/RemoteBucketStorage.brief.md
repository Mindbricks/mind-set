# RemoteBucketStorage (brief)

**Level:** `section` · **Family:** [RemoteBucket](../ontology/families.md#remotebucket) (domain `Service`)

Full page: [RemoteBucketStorage.md](./RemoteBucketStorage.md) · Ontology: [RemoteBucketStorage in Part 1](../ontology/RemoteBucketStorage.md)

Storage configuration for the remote bucket.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `providerName` | `String` | yes |  |  | Name of the project-level bucketProvider that holds this bucket's credentials and defaults (configured under |
| `remoteBucketName` | `String` | no |  |  | Optional override for the physical bucket name at the provider. |
| `keyPrefix` | `String` | no |  |  | Optional path prefix added to every stored object key (e.g., 'avatars/' produces keys like 'avatars/{uuid}'). |
| `presignTTLSeconds` | `Integer` | no | `900` |  | Lifetime of a presigned URL in seconds. |
| `serverSideEncryption` | `Boolean` | no | `false` |  | When true, enables server-side encryption at the provider (SSE-S3 for AWS, default encryption for GCS/Azure) by signing `x-amz-server-side-encryption: AES256` |
| `objectCacheControl` | `String` | no | `null` |  | Cache-Control this bucket's objects are stored and served with. |
| `delivery` | `RemoteBucketDelivery` | no | `"presigned"` | `presigned`, `public` | How GET /bucket/{name}/download/:key hands out the bytes. 'presigned' (the default) authorizes the request and answers 302 with a fresh short-lived presigned |
| `publicBaseUrl` | `String` | no | `null` |  | The https URL that maps to the ROOT of the physical bucket when delivery is 'public': the S3 virtual-hosted URL (https://<bucket>.s3.<region>.amazonaws.com) |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`

Messages and fixes: the full page.
