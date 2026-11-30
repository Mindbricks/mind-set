# VideoLiveTranslationSettings (brief)

**Level:** `subsection` · **Family:** [VideoRoom](../ontology/families.md#videoroom) (domain `Service`)

Full page: [VideoLiveTranslationSettings.md](./VideoLiveTranslationSettings.md) · Ontology: [VideoLiveTranslationSettings in Part 1](../ontology/VideoLiveTranslationSettings.md)

Live caption translation for the room.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `enabled` | `Boolean` | no | `false` |  | Master toggle for live translation. |
| `providerName` | `String` | no |  |  | Name of the AI provider to translate with (must match a projectSettings.aiProvidersSettings.aiProviders[].name). |
| `targetLanguages` | `String`[] | no |  |  | BCP-47 language codes to translate the live captions into (e.g. ['en', 'tr', 'de']). |
| `persistTranslations` | `Boolean` | no | `false` |  | When true, translated caption segments are also persisted as {name}Transcript rows tagged with their language (searchable). |

## Constraints

No rule beyond the property types is attributed to this pattern.
