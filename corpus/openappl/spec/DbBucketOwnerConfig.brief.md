# DbBucketOwnerConfig (brief)

**Level:** `section` · **Family:** [DbBucket](../ontology/families.md#dbbucket) (domain `Service`)

Full page: [DbBucketOwnerConfig.md](./DbBucketOwnerConfig.md) · Ontology: [DbBucketOwnerConfig in Part 1](../ontology/DbBucketOwnerConfig.md)

Optional pairing with another data object.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `hasOwnerDataObject` | `Boolean` | yes |  |  | Enable pairing this bucket with a data object. |
| `configuration` | [`DbBucketOwnerConfigSettings`](./DbBucketOwnerConfigSettings.brief.md) | no |  |  | Configuration for the owner data-object pairing. |

## Constraints

`REQUIRED_FIELD_MISSING`

Messages and fixes: the full page.
