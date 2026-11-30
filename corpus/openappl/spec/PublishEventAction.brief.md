# PublishEventAction (brief)

**Level:** `section` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [PublishEventAction.md](./PublishEventAction.md) · Ontology: [PublishEventAction in Part 1](../ontology/PublishEventAction.md)

**Extends:** [BusinessApiAction](./BusinessApiAction.brief.md)

Publishes a message to an event topic (such as a message bus, queue, or pub/sub channel) as part of the Business API flow.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `topic` | `String` | yes |  |  | The name of the topic, channel, or event key to which the message will be published. |
| `message` | [`MScript`](./MScript.brief.md) | yes |  |  | An MScript expression that evaluates to the message payload to send. |
| `actorTenantId` | [`MScript`](./MScript.brief.md) | no |  |  | Optional MScript tenant id for session-less cron or system APIs publishing tenant-scoped events, for example { js: 'this.row.companyId' }. |
| `allowEmptyKeys` | `String` | no |  |  | Comma-separated TOP-LEVEL keys of `message` that are allowed to be empty or absent ON PURPOSE. |

## Constraints

`REQUIRED_FIELD_MISSING`, `EXPLICIT_TOPIC_REQUIRED`, `PUBLISH_ACTOR_TENANT_SESSION_PRECEDENCE`, `PUBLISH_OPTIONAL_CONTEXT_UNGUARDED`

Messages and fixes: the full page.

Example, migration and notes: the full page.
