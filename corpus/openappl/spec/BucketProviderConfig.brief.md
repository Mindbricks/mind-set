# BucketProviderConfig (brief)

**Level:** `subsection` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

Full page: [BucketProviderConfig.md](./BucketProviderConfig.md) · Ontology: [BucketProviderConfig in Part 1](../ontology/BucketProviderConfig.md)

Provider credentials and defaults.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `defaultBucketName` | `String` | no |  |  | Default physical bucket name at the provider. |
| `accessKeyId` | `String` | no |  |  | (s3/r2/s3Compatible) Access Key ID for the storage account. |
| `secretAccessKey` | `String` | no |  |  | (s3/r2/s3Compatible) Secret Access Key for the storage account. |
| `region` | `String` | no |  |  | (s3/r2/s3Compatible) AWS region, e.g. 'us-east-1'. |
| `endpoint` | `String` | no |  |  | (r2/s3Compatible, optional for s3) Custom endpoint URL. |
| `forcePathStyle` | `Boolean` | no | `false` |  | (r2/s3Compatible) Set true to force path-style URLs. |
| `publicPresignBase` | `String` | no |  |  | (s3/r2/s3Compatible) PUBLIC base URL (scheme + host[:port]) that presigned upload/download URLs are signed against, for stores whose `endpoint` |
| `apiEndpoint` | `String` | no |  |  | (gcs, optional) Absolute HTTP(S) API endpoint URL. |
| `projectId` | `String` | no |  |  | (gcs) Google Cloud project ID that owns the bucket. |
| `clientEmail` | `String` | no |  |  | (gcs) Service-account email used to sign API requests. |
| `privateKey` | `Text` | no |  |  | (gcs) Service-account private key (PEM). |
| `connectionString` | `Text` | no |  |  | (azure) Full Azure Blob connection string (DefaultEndpointsProtocol=...;AccountName=...;AccountKey=...). |
| `useManagedIdentity` | `Boolean` | no | `false` |  | (azure) When true, the adapter authenticates using `DefaultAzureCredential` (managed identity / workload identity / az login chain) instead of a shared key. |
| `accountName` | `String` | no |  |  | (azure) Storage account name. |
| `accountKey` | `Text` | no |  |  | (azure) Storage account shared key. |

## Constraints

No rule beyond the property types is attributed to this pattern.
