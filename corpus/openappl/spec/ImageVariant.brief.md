# ImageVariant (brief)

**Level:** `subsection` · **Family:** [RemoteBucket](../ontology/families.md#remotebucket) (domain `Service`)

Full page: [ImageVariant.md](./ImageVariant.md) · Ontology: [ImageVariant in Part 1](../ontology/ImageVariant.md)

One resized copy of every image a bucket stores (see RemoteBucketBasics.imageVariants).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | Variant name, unique within the bucket (case-insensitive). |
| `width` | `Integer` | yes |  |  | Target width in pixels, an integer from 1 to 10000. |
| `height` | `Integer` | no |  |  | Optional target height in pixels (1 to 10000). |
| `fit` | `ImageVariantFit` | no | `"inside"` | `inside`, `cover`, `contain`, `fill`, `outside` | How the image is fitted to width x height (the sharp `fit` option). |
| `format` | `ImageVariantFormat` | no | `"webp"` | `webp`, `jpeg`, `png`, `avif` | Output format of the variant object, which also gives its key extension and Content-Type. |
| `quality` | `Integer` | no | `80` |  | Encoder quality from 1 to 100 for webp, jpeg and avif. |
| `withoutEnlargement` | `Boolean` | no | `true` |  | When true (the default), an image smaller than the target is never upscaled: the variant keeps the original dimensions (re-encoded in `format`). |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
