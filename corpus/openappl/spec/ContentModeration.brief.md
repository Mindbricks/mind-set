# ContentModeration (brief)

**Level:** `section` · **Family:** [EventNotification](../ontology/families.md#eventnotification) (domain `NotificationService`)

Full page: [ContentModeration.md](./ContentModeration.md) · Ontology: [ContentModeration in Part 1](../ontology/ContentModeration.md)

Decision moderation of content that is not a DataObject write: objectModeration applied to RealtimeHub messages and outbound notification content.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `enabled` | `Boolean` | yes |  |  | Turns moderation on for this surface. |
| `providerName` | `String` | yes |  |  | Name of the `projectSettings.decisionProvidersSettings.decisionProviders[]` entry that judges this surface's content. |
| `model` | `String` | no |  |  | Optional PINNED model version for this surface's decisions, overriding the provider entry's configured model. |
| `policy` | `Text` | yes |  |  | The moderation guideline in plain language - the instructions of the `verdict` question, judged against the content (a hub message's type and content |
| `confidenceThreshold` | `Double` | no | `0.8` |  | Confidence at or above which an `accept` or `reject` verdict is acted on directly; below it the content goes to `review` for a human. |
| `messageTypes` | `String`[] | no |  |  | RealtimeHub only: the message types that are judged. |
| `exemptRoles` | `String`[] | no | `[]` |  | RealtimeHub only: roles whose messages bypass moderation and are delivered directly. |
| `reviewerRoles` | `String`[] | no |  |  | Roles that see the review queue and accept or reject held content. |
| `wantReason` | `Boolean` | yes |  |  | When true, a `reject` or `review` verdict is escalated to the `escalateTo` agent for a written analysis, after the sender is answered and bounded in time |
| `escalateTo` | `String` | no |  |  | Name of the AI agent that writes the reason for a `reject` or `review` verdict: an AI agent of the service or one the agent hub serves |
| `userMessageMode` | `ObjectModerationUserMessageMode` | no | `"generic"` | `generic`, `llm` | What the sender of a held or rejected hub message is told (ObjectModerationUserMessageMode): `generic` (the default) shows `genericMessage`; `llm` shows |
| `genericMessage` | `Text` | no | `"Your submission is being reviewed."` |  | The message the sender of a held or rejected hub message sees when no agent-written message applies. |
| `onProviderError` | `ObjectModerationProviderErrorPolicy` | no | `"failToReview"` | `failToReview`, `failToReject` | What happens when the decision provider fails instead of answering (ObjectModerationProviderErrorPolicy): `failToReview` (the default) holds the content |
| `timeoutMs` | `Integer` | no | `5000` |  | Timeout of one provider decision in milliseconds, enforced by the framework; a timeout is a transport failure and follows `onProviderError`. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`, `CONTENT_MODERATION_HANDLED_MESSAGE_TYPE`, `CONTENT_MODERATION_MESSAGE_TYPE_NOT_FOUND`, `OBJECT_MODERATION_LANGUAGE_UNSUPPORTED`

Messages and fixes: the full page.
