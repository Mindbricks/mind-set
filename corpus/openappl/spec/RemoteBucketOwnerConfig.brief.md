# RemoteBucketOwnerConfig (brief)

**Level:** `section` · **Family:** [RemoteBucket](../ontology/families.md#remotebucket) (domain `Service`)

Full page: [RemoteBucketOwnerConfig.md](./RemoteBucketOwnerConfig.md) · Ontology: [RemoteBucketOwnerConfig in Part 1](../ontology/RemoteBucketOwnerConfig.md)

Optional pairing with another data object.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `hasOwnerDataObject` | `Boolean` | yes |  |  | Enable pairing this bucket with a data object. |
| `configuration` | [`RemoteBucketOwnerConfigSettings`](./RemoteBucketOwnerConfigSettings.brief.md) | no |  |  | Configuration for the owner data-object pairing. |

## Constraints

`REQUIRED_FIELD_MISSING`

Messages and fixes: the full page.
