# ContentLocalizationSettings (brief)

**Level:** `section` · **Family:** [ContentModel](../ontology/families.md#contentmodel) (domain `Service`)

Full page: [ContentLocalizationSettings.md](./ContentLocalizationSettings.md) · Ontology: [ContentLocalizationSettings in Part 1](../ontology/ContentLocalizationSettings.md)

The localization capability of a content model.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `enabled` | `Boolean` | no | `false` |  | Master toggle for localization. |
| `locales` | `String`[] | no |  |  | BCP-47 locale codes this content is authored in (e.g. ['en', 'tr', 'de']). |
| `defaultLocale` | `String` | no |  |  | The authoritative locale unlocalized fields mirror from and delivery falls back to. |
| `fallbackToDefault` | `Boolean` | no | `true` |  | When true (default), a delivery request for a locale with no published variant serves the default-locale variant instead of 404. |

## Constraints

No rule beyond the property types is attributed to this pattern.
