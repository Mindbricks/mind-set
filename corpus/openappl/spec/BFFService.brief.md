# BFFService (brief)

**Level:** `module` · **Family:** [BFFService](../ontology/families.md#bffservice)

Full page: [BFFService.md](./BFFService.md) · Ontology: [BFFService in Part 1](../ontology/BFFService.md)

Configuration settings for the BFF (Backend-for-Frontend) service in the project.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `serviceSettings` | [`BffServiceSettings`](./BffServiceSettings.brief.md) | no |  |  | Module-level settings chapter for the BFF service — currently holds the documentation section that MindUI reads when wiring DataView consumers in pages. |
| `dataViews` | [`DataView`](./DataView.brief.md)[] | no |  |  | A list of DataView definitions that describe how data should be aggregated and exposed by the BFF service. |

## Constraints

`DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
