# VideoProvidersSettings (brief)

**Level:** `section` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

Full page: [VideoProvidersSettings.md](./VideoProvidersSettings.md) · Ontology: [VideoProvidersSettings in Part 1](../ontology/VideoProvidersSettings.md)

Container for video-conference / live-broadcast provider configurations (docs/ADR-video-conference-pattern-family.md §3).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `videoProviders` | [`VideoProvider`](./VideoProvider.brief.md)[] | no |  |  | List of configured video providers. |

## Constraints

`DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
