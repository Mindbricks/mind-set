# ObjectModeration (brief)

**Level:** `section` · **Family:** [ContentModel](../ontology/families.md#contentmodel) (domain `Service`)

Full page: [ObjectModeration.md](./ObjectModeration.md) · Ontology: [ObjectModeration in Part 1](../ontology/ObjectModeration.md)

Decision-moderated writes on a data object.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `enabled` | `Boolean` | yes |  |  | Turns moderation on for this object. |
| `mode` | `ObjectModerationMode` | no | `"staged"` | `staged`, `onPlace` | Where a moderated write lands while it waits (ObjectModerationMode). `staged` (the default) holds it on the review row until accept, so the real object never |
| `providerName` | `String` | yes |  |  | Name of the `projectSettings.decisionProvidersSettings.decisionProviders[]` entry that judges this object's writes. |
| `model` | `String` | no |  |  | Optional PINNED model version for this object's decisions, overriding the provider entry's configured model. |
| `policy` | `Text` | yes |  |  | The moderation guideline in plain language - the instructions of the `verdict` question, judged against the submitted values. |
| `confidenceThreshold` | `Double` | no | `0.8` |  | Confidence at or above which an `accept` or `reject` verdict is acted on directly; below it the submission goes to `review` for a human. |
| `moderatedProperties` | [`PropRefer`](./PropRefer.brief.md)[] | no |  |  | The properties whose values are judged, and whose change triggers moderation. |
| `exemptRoles` | `String`[] | no | `[]` |  | Roles whose writes bypass moderation and land directly. |
| `reviewerRoles` | `String`[] | no |  |  | Roles that see the review queue and accept or reject held submissions. |
| `wantReason` | `Boolean` | yes |  |  | When true, a `reject` or `review` verdict is escalated to the `escalateTo` agent for a written analysis, after the response and bounded in time. |
| `escalateTo` | `String` | no |  |  | Name of the AI agent that writes the reason for a `reject` or `review` verdict: an entry of this service's `aiAgents[]` or an agent the agent hub serves. |
| `userMessageMode` | `ObjectModerationUserMessageMode` | no | `"generic"` | `generic`, `llm` | What the author of a held or rejected submission is told (ObjectModerationUserMessageMode): `generic` (the default) shows `genericMessage`; `llm` shows |
| `genericMessage` | `Text` | no | `"Your submission is being reviewed."` |  | The message the author sees for a held or rejected submission when no agent-written message applies. |
| `onProviderError` | `ObjectModerationProviderErrorPolicy` | no | `"failToReview"` | `failToReview`, `failToReject` | What happens when the decision provider fails instead of answering (ObjectModerationProviderErrorPolicy): `failToReview` (the default) holds the submission |
| `timeoutMs` | `Integer` | no | `5000` |  | Timeout of one provider decision in milliseconds, enforced by the framework (the provider adapters carry none); a timeout is a transport failure and follows |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`, `INVALID_PROP_REFER_FORMAT`, `DECISION_MODEL_NOT_PINNED`, `OBJECT_MODERATION_CONTENT_ON_PLACE`, `OBJECT_MODERATION_ESCALATION_TARGET_NOT_FOUND`, `OBJECT_MODERATION_LANGUAGE_UNSUPPORTED`, `OBJECT_MODERATION_LLM_MESSAGE_WITHOUT_REASON`, `OBJECT_MODERATION_MANAGED_COLUMN_WRITTEN`, `OBJECT_MODERATION_NO_WRITE_API`, `OBJECT_MODERATION_ON_SYSTEM_OBJECT`, `OBJECT_MODERATION_POLICY_MISSING`, `OBJECT_MODERATION_PROPERTY_NOT_FOUND`, `OBJECT_MODERATION_PROVIDER_NOT_FOUND`, `OBJECT_MODERATION_REASON_WITHOUT_ESCALATION`, `OBJECT_MODERATION_RESERVED_PROPERTY`, `OBJECT_MODERATION_STATUS_COLUMN_TAKEN`, `OBJECT_MODERATION_THRESHOLD_IN_DRIFT_BAND`, `OBJECT_MODERATION_THRESHOLD_RANGE`, `OBJECT_MODERATION_UNCERTAIN_GLOBAL_AGGREGATION`, `OBJECT_MODERATION_UNGATEABLE_GLOBAL_AGGREGATION`, `OBJECT_MODERATION_UNGATEABLE_PROJECTION`, `OBJECT_MODERATION_UNGATEABLE_VIEW_STAT`, `OBJECT_MODERATION_UNGATED_READ_PATH`, `OBJECT_MODERATION_UNKNOWN_ROLE`, `OBJECT_MODERATION_UNSTAGED_WRITE_PATH`

Messages and fixes: the full page.
