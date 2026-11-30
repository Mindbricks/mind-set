# AgentHarnessTrigger (brief)

**Level:** `section` · **Family:** [AgentHarness](../ontology/families.md#agentharness) (domain `AgentHubConfig`)

Full page: [AgentHarnessTrigger.md](./AgentHarnessTrigger.md) · Ontology: [AgentHarnessTrigger in Part 1](../ontology/AgentHarnessTrigger.md)

A Kafka trigger of an AgentHarness: a matching event starts a background session (origin `kafka`) as the agentHub M2M service identity.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | Unique trigger name within the harness (codeName). |
| `topic` | `String` | yes |  |  | The Kafka topic to consume. |
| `groupId` | `String` | no |  |  | Consumer group id. |
| `condition` | [`MScript`](./MScript.brief.md) | no |  |  | Optional synchronous MScript expression over `(message, topic, headers)`; the event starts a session only when it is truthy. |
| `introPrompt` | [`MScript`](./MScript.brief.md) | yes |  |  | MScript expression over `(message, topic, headers)` that returns the session's first user message, for example a template literal |
| `dedupKey` | [`MScript`](./MScript.brief.md) | no |  |  | Optional MScript expression over `(message, topic, headers)` returning a key; a second event with the same key does not start a second session (AgentKafkaGuard |
| `tenantId` | [`MScript`](./MScript.brief.md) | no |  |  | The tenant the triggered session runs in, as an MScript expression over `(message, topic, headers)`, for example `message.data.storeId`. |
| `enabled` | `Boolean` | no | `true` |  | When false, the trigger does not consume. |
| `concurrency` | `Integer` | no | `1` |  | How many events of this trigger are processed at once. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`, `VALUE_OUT_OF_RANGE`

Messages and fixes: the full page.
