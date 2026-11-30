# ContentMediaSettings (brief)

**Level:** `section` · **Family:** [ContentModel](../ontology/families.md#contentmodel) (domain `Service`)

Full page: [ContentMediaSettings.md](./ContentMediaSettings.md) · Ontology: [ContentMediaSettings in Part 1](../ontology/ContentMediaSettings.md)

Media fields hold bucket asset descriptors; upload through the existing service bucket routes, then attach the descriptor using the editorial update API.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `bucketName` | `String` | yes |  |  | Name of the service bucket (a remoteBuckets[] or nativeBuckets[] entry in the SAME service) media assets are stored in. |
| `allowedKinds` | `ContentMediaKind`[] | no |  | `image`, `video`, `audio`, `document` | The media kinds editors may attach. |
| `maxFileSizeMb` | `Integer` | no |  |  | Maximum size of one media asset in megabytes. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
