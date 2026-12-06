# ContentRoutingSettings (brief)

**Level:** `section` · **Family:** [ContentModel](../ontology/families.md#contentmodel) (domain `Service`)

Full page: [ContentRoutingSettings.md](./ContentRoutingSettings.md) · Ontology: [ContentRoutingSettings in Part 1](../ontology/ContentRoutingSettings.md)

Public delivery routing generates a slug on first publish from slugSource; drafts are addressed by id in editorial APIs.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `basePath` | `String` | no |  |  | The public frontend path this content lives under, surfaced in delivery payloads and the sitemap feed (e.g. '/blog', '/help', '/legal/privacy' for a singleton). |
| `slugSource` | `String` | no |  |  | Name of the declared field the slug is generated from (kebab-cased, uniquified). |
| `seoEnabled` | `Boolean` | no | `true` |  | When true (default), a 'seo' object property (title, description, canonicalUrl, ogImage, structuredData) is synthesized and served with each routed record. |
| `engagement` | `Boolean` | no | `false` |  | The engagement preset (nodejs, rust). |

## Constraints

`INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
