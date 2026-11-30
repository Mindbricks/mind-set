# BucketProvider (brief)

**Level:** `subsection` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

Full page: [BucketProvider.md](./BucketProvider.md) · Ontology: [BucketProvider in Part 1](../ontology/BucketProvider.md)

A named cloud-storage bucket provider configuration.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | Unique provider identifier within the project. |
| `provider` | `RemoteBucketStorageProvider` | no | `"s3"` | `s3`, `gcs`, `azure`, `r2`, `s3Compatible` | The storage backend type. 's3' = AWS S3; 'r2' = Cloudflare R2 (S3-compatible); 's3Compatible' = any other S3-compatible object store reached via a custom |
| `configuration` | [`BucketProviderConfig`](./BucketProviderConfig.brief.md) | no |  |  | Provider credentials and defaults. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`, `AZURE_ACCOUNT_KEY_PAIR_INCOMPLETE`, `AZURE_AUTH_MODE_AMBIGUOUS`, `AZURE_AUTH_MODE_REQUIRED`, `BUCKET_CONFIG_LIST_CANONICALIZED`, `BUCKET_GCS_API_ENDPOINT_INVALID`, `BUCKET_NAME_INVALID`, `BUCKET_NAME_PLACEHOLDER`, `BUCKET_PROVIDER_AWS_REGION_UNCONFIRMED`, `BUCKET_PROVIDER_MISSING_CONFIGURATION`

Messages and fixes: the full page.
