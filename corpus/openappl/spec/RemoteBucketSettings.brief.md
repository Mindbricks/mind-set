# RemoteBucketSettings (brief)

**Level:** `section` · **Family:** [RemoteBucket](../ontology/families.md#remotebucket) (domain `Service`)

Full page: [RemoteBucketSettings.md](./RemoteBucketSettings.md) · Ontology: [RemoteBucketSettings in Part 1](../ontology/RemoteBucketSettings.md)

Extension settings of a RemoteBucket's auto-generated {name}RemoteFile metadata data object.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `additionalColumns` | [`DataProperty`](./DataProperty.brief.md)[] | no |  |  | Extra columns of the {name}RemoteFile twin: full DataProperty declarations (type, enum options, default, relation, index settings), validated like |
| `compositeIndexSettings` | [`CompositeIndex`](./CompositeIndex.brief.md)[] | no |  |  | Composite indexes on the {name}RemoteFile twin, for RemoteBucket and NativeBucket. |

## Constraints

`DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
