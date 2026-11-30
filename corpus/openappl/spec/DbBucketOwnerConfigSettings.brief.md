# DbBucketOwnerConfigSettings (brief)

**Level:** `subsection` · **Family:** [DbBucket](../ontology/families.md#dbbucket) (domain `Service`)

Full page: [DbBucketOwnerConfigSettings.md](./DbBucketOwnerConfigSettings.md) · Ontology: [DbBucketOwnerConfigSettings in Part 1](../ontology/DbBucketOwnerConfigSettings.md)

Configuration for the owner data object pairing.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `dataObjectName` | [`LocalDataObjectName`](./LocalDataObjectName.brief.md) | yes |  |  | The data object to pair with (e.g., 'user', 'product'). |
| `relationProperty` | `String` | no |  |  | Property name for the relation ID on the bucket file record. |
| `downloadRequiresActiveOwner` | `Boolean` | no | `false` |  | When true, every route of this bucket that hands back the file (download by storage key, access key or row id, the DbBucket /shared link, and the DbBucket |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`, `INVALID_LOCAL_DATA_OBJECT_NAME_FORMAT`

Messages and fixes: the full page.
