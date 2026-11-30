# ChatHandlerAction (brief)

**Level:** `subsection` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

Full page: [ChatHandlerAction.md](./ChatHandlerAction.md) · Ontology: [ChatHandlerAction in Part 1](../ontology/ChatHandlerAction.md)

The one business API call of a chat handler, over the API's REST route.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `service` | `String` | no |  |  | The service that declares `api`. |
| `api` | `String` | yes |  |  | The business API to call. |
| `parameters` | [`ChatHandlerParameter`](./ChatHandlerParameter.brief.md)[] | no |  |  | The API parameters filled from the message, by parameter name; each value is a template (`{{args.0}}`, `{{location.latitude}}`, ...). |

## Constraints

`REQUIRED_FIELD_MISSING`, `DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
