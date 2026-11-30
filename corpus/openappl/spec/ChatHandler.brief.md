# ChatHandler (brief)

**Level:** `subsection` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

Full page: [ChatHandler.md](./ChatHandler.md) · Ontology: [ChatHandler in Part 1](../ontology/ChatHandler.md)

One deterministic chat handler: a match, an optional business API call and a reply template.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | Unique handler name within the provider; it names the handler in the logs. |
| `description` | `String` | no |  |  | Shown after the command in the help reply (`/command - description`). |
| `match` | [`ChatHandlerMatch`](./ChatHandlerMatch.brief.md) | yes |  |  | Which inbound messages this handler claims: a `/command`, a message type (a location, an image, ...), a pattern over the text, or the reply to a push prompt. |
| `action` | [`ChatHandlerAction`](./ChatHandlerAction.brief.md) | no |  |  | The business API the handler calls. |
| `response` | [`ChatHandlerResponse`](./ChatHandlerResponse.brief.md) | yes |  |  | The reply sent to the sender: a text, a list rendered from the API answer, and the text sent when the call fails. |
| `allowAnonymous` | `Boolean` | no | `false` |  | When true the handler also runs for a sender with no linked account; the API is then called with NO credential (no bearer, no machine token), so `action.api` |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
