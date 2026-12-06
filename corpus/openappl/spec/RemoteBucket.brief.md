# RemoteBucket (brief)

**Level:** `chapter` · **Family:** [RemoteBucket](../ontology/families.md#remotebucket) (domain `Service`)

Full page: [RemoteBucket.md](./RemoteBucket.md) · Ontology: [RemoteBucket in Part 1](../ontology/RemoteBucket.md)

A cloud-storage-backed file bucket.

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
| `bucketBasics` | [`RemoteBucketBasics`](./RemoteBucketBasics.brief.md) | yes |  |  | Core bucket settings: name, description, size limits, allowed file types and antivirus scanning. |
| `bucketStorage` | [`RemoteBucketStorage`](./RemoteBucketStorage.brief.md) | yes |  |  | Storage configuration: which named project `bucketProvider` to use, the optional physical bucket override, and how download URLs are generated. |
| `bucketAuthorization` | [`RemoteBucketAuthorization`](./RemoteBucketAuthorization.brief.md) | yes |  |  | Read/write authorization for the remote bucket — who can upload and download files, via role-based access, access keys, or custom authorization scripts. |
| `ownerDataObject` | [`RemoteBucketOwnerConfig`](./RemoteBucketOwnerConfig.brief.md) | no |  |  | Optional pairing with an owner data object — each file gains a foreign-key relation to it (e.g. a product's images, a user's documents), enabling owner-filtered |
| `remoteBucketSettings` | [`RemoteBucketSettings`](./RemoteBucketSettings.brief.md) | no |  |  | Optional extension settings of the bucket's auto-generated {name}RemoteFile metadata data object. additionalColumns appends designer-declared columns after its |

## Constraints

`REQUIRED_FIELD_MISSING`, `BUCKET_OWNER_RELATION_NAME_RESERVED`, `REMOTE_BUCKET_COLUMN_NAME_RESERVED`, `REMOTE_BUCKET_COLUMN_REQUIRED_WITHOUT_DEFAULT`, `REMOTE_BUCKET_COLUMNS_NOT_PERSISTED`, `REMOTE_BUCKET_DUPLICATE_NAME`, `REMOTE_BUCKET_NAME_CONFLICT`, `REMOTE_BUCKET_NAME_EMPTY`, `REMOTE_BUCKET_OWNER_NOT_CONFIGURED`, `REMOTE_BUCKET_OWNER_NOT_FOUND`, `REMOTE_BUCKET_PROVIDER_MISSING`, `REMOTE_BUCKET_PROVIDER_NOT_FOUND`, `REMOTE_BUCKET_UPLOAD_FIELD_NAME_RESERVED`, `REMOTE_BUCKET_UPLOAD_FIELD_NOT_IMPLEMENTED`, `REMOTE_BUCKET_UPLOAD_FIELD_UNSUPPORTED`

Messages and fixes: the full page.
