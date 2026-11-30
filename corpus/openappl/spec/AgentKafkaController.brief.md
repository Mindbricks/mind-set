# AgentKafkaController (brief)

**Level:** `section` · **Family:** [AIAgent](../ontology/families.md#aiagent) (domain `Service`)

Full page: [AgentKafkaController.md](./AgentKafkaController.md) · Ontology: [AgentKafkaController in Part 1](../ontology/AgentKafkaController.md)

Defines a Kafka-triggered controller for the AI agent.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | Unique identifier for this Kafka controller within the agent. |
| `topic` | `String` | yes |  |  | Kafka topic to subscribe to, written as the full topic name. |
| `groupId` | `String` | no |  |  | Optional Kafka consumer group ID. |
| `condition` | [`MScript`](./MScript.brief.md) | no |  |  | Optional MScript predicate that decides whether this controller handles an incoming event at all. |
| `dataMapping` | [`MScript`](./MScript.brief.md) | no |  |  | MScript expression that transforms the incoming Kafka message into the agent's request body. |
| `enabled` | `Boolean` | no | `true` |  | Set to true to activate this Kafka controller. |
| `concurrency` | `Integer` | no | `1` |  | Maximum number of agent runs this controller executes AT ONCE on one service replica. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`, `VALUE_OUT_OF_RANGE`, `AGENT_KAFKA_CONDITION_ASYNC`

Messages and fixes: the full page.
