# ChatPrompt (brief)

**Level:** `subsection` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

Full page: [ChatPrompt.md](./ChatPrompt.md) · Ontology: [ChatPrompt in Part 1](../ontology/ChatPrompt.md)

A push prompt of a channel provider: an EventNotification delivered by this provider whose rendered text becomes a message with choices.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | Unique prompt name within the provider, named by `match.prompt` of a `promptReply` handler. |
| `notification` | `String` | yes |  |  | The EventNotification (`notificationService.eventNotifications[].eventNotificationBasics.name`) whose message this prompt sends. |
| `choices` | [`ChatPromptChoice`](./ChatPromptChoice.brief.md)[] | no |  |  | The choices, 1 to 10 with unique ids (CHAT_HANDLER_PROMPT_CHOICES_INVALID). |
| `ttlHours` | `Integer` | no | `24` |  | How long a choice can be tapped, in hours, 1 to 168 (CHAT_HANDLER_PROMPT_TTL_INVALID). |
| `data` | [`ChatHandlerParameter`](./ChatHandlerParameter.brief.md)[] | no |  |  | Data recorded with the prompt and read back by the reply handler as `prompt.data.<key>`; each value is a template over `event.<key>` (the notification's event |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`, `DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
