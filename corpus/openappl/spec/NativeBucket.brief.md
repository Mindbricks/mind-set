# NativeBucket (brief)

**Level:** `chapter` · **Family:** [NativeBucket](../ontology/families.md#nativebucket) (domain `Service`)

Full page: [NativeBucket.md](./NativeBucket.md) · Ontology: [NativeBucket in Part 1](../ontology/NativeBucket.md)

A self-hosted object-storage bucket backed by a platform-PROVISIONED, SeaweedFS (S3-API-compatible) store (docs/ADR-native-bucket-pattern.md, docs/ADR-seaweedfs-nativebucket.md).

### Runtime helpers callable from your code

| Helper | How your code reaches it | What it does | Languages |
| --- | --- | --- | --- |
| `readBucketObject` | `const { readBucketObject } = require("bucketLayer/bucket-router")` | Read one object's bytes in process: `readBucketObject(bucketName, storageKey, opts?)` accepts | nodejs, java, dotnet, rust |
| `readBucketObjectAs` | `const { readBucketObjectAs } = require("bucketLayer/bucket-router")` | Read one object's bytes in process FOR A READER | nodejs |
| `writeBucketObject` | `const { writeBucketObject } = require("bucketLayer/bucket-router")` | Store one object in process through the bucket's own upload route body (gate, MIME sniff, scan, size | nodejs, java, dotnet, rust |
| `deleteBucketObject` | `const { deleteBucketObject } = require("bucketLayer/bucket-router")` | Delete one object in process through the bucket's own delete route body and gate | nodejs, java, dotnet, rust |

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `bucketBasics` | [`RemoteBucketBasics`](./RemoteBucketBasics.brief.md) | yes |  |  | Core settings for the native bucket: name, description, size limits, allowed MIME types, and antivirus scanning. |
| `bucketStorage` | [`NativeBucketStorage`](./NativeBucketStorage.brief.md) | yes |  |  | Storage configuration for the native bucket: optional physical-bucket override, key prefix, and how download URLs are generated. |
| `bucketAuthorization` | [`RemoteBucketAuthorization`](./RemoteBucketAuthorization.brief.md) | yes |  |  | Authorization settings for read and write access to the native bucket. |
| `ownerDataObject` | [`RemoteBucketOwnerConfig`](./RemoteBucketOwnerConfig.brief.md) | no |  |  | Optional pairing with another data object. |
| `remoteBucketSettings` | [`RemoteBucketSettings`](./RemoteBucketSettings.brief.md) | no |  |  | Optional extension settings of the bucket's auto-generated {name}RemoteFile metadata data object. additionalColumns appends designer-declared columns after its |

## Constraints

`REQUIRED_FIELD_MISSING`, `NATIVE_BUCKET_DUPLICATE_NAME`, `NATIVE_BUCKET_NAME_CONFLICT`, `NATIVE_BUCKET_NAME_FOREIGN`, `NATIVE_BUCKET_NAME_INVALID`, `NATIVE_BUCKET_OWNER_NOT_CONFIGURED`, `NATIVE_BUCKET_OWNER_NOT_FOUND`

Messages and fixes: the full page.
