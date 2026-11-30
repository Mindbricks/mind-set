# NativeBucketStorage (brief)

**Level:** `section` · **Family:** [NativeBucket](../ontology/families.md#nativebucket) (domain `Service`)

Full page: [NativeBucketStorage.md](./NativeBucketStorage.md) · Ontology: [NativeBucketStorage in Part 1](../ontology/NativeBucketStorage.md)

Storage configuration for a NativeBucket.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `nativeBucketName` | `String` | no |  |  | Optional override for the physical bucket name in the managed SeaweedFS store. |
| `keyPrefix` | `String` | no |  |  | Optional path prefix added to every stored object key (e.g., 'avatars/' produces keys like 'avatars/{uuid}'). |
| `presignTTLSeconds` | `Integer` | no | `900` |  | Lifetime of a presigned URL in seconds. |
| `serverSideEncryption` | `Boolean` | no | `false` |  | When true, enables server-side encryption (SSE-S3 / AES256) on the managed SeaweedFS store. |
| `objectCacheControl` | `String` | no | `null` |  | Cache-Control this bucket's objects are stored and served with. |

## Constraints

No rule beyond the property types is attributed to this pattern.
