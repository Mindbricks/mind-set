# ContentWebhook (brief)

**Level:** `subsection` · **Family:** [ContentModel](../ontology/families.md#contentmodel) (domain `Service`)

Full page: [ContentWebhook.md](./ContentWebhook.md) · Ontology: [ContentWebhook in Part 1](../ontology/ContentWebhook.md)

One outbound publishing webhook target of a content model (eventSettings.webhooks[]).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | Unique name of this webhook target within the model (e.g. 'siteBuildHook', 'cdnPurge'). |
| `url` | `String` | yes |  |  | The absolute http(s) URL the signed event POST is sent to — a static-site build hook, a cache-purge endpoint, or any HTTP consumer. |
| `events` | `ContentWebhookEvent`[] | no | `["published","unpublished"]` | 10 values, see [ContentWebhookEvent](./ContentWebhook.md#contentwebhookevent) | The lifecycle events this target subscribes to. |
| `secret` | `String` | no |  |  | Optional shared secret for signing. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
