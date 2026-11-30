# DbBucket (brief)

**Level:** `chapter` · **Family:** [DbBucket](../ontology/families.md#dbbucket) (domain `Service`)

Full page: [DbBucket.md](./DbBucket.md) · Ontology: [DbBucket in Part 1](../ontology/DbBucket.md)

A database-backed file storage bucket.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `bucketBasics` | [`DbBucketBasics`](./DbBucketBasics.brief.md) | yes |  |  | Core bucket settings: name, description, size limits, allowed file types and antivirus scanning. |
| `bucketAuthorization` | [`DbBucketAuthorization`](./DbBucketAuthorization.brief.md) | yes |  |  | Read/write authorization for the bucket — who can upload and download files, via role-based access, access keys, or custom authorization scripts. |
| `ownerDataObject` | [`DbBucketOwnerConfig`](./DbBucketOwnerConfig.brief.md) | no |  |  | Optional pairing with an owner data object — each file gains a foreign-key relation to it (e.g. a product's images, a user's documents), enabling owner-filtered |

## Constraints

`REQUIRED_FIELD_MISSING`, `DB_BUCKET_DUPLICATE_NAME`, `DB_BUCKET_NAME_CONFLICT`, `DB_BUCKET_OWNER_NOT_CONFIGURED`, `DB_BUCKET_OWNER_NOT_FOUND`

Messages and fixes: the full page.
