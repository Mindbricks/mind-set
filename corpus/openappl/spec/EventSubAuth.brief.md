# EventSubAuth (brief)

**Level:** `section` · **Family:** [EventSubscription](../ontology/families.md#eventsubscription) (domain `Service`)

Full page: [EventSubAuth.md](./EventSubAuth.md) · Ontology: [EventSubAuth in Part 1](../ontology/EventSubAuth.md)

Authorization configuration for this event subscription.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `absoluteRoles` | `String`[] | no |  |  | List of role names (from session.roleId) that bypass ALL authorization checks. |
| `checkRoles` | `String`[] | no |  |  | List of role names REQUIRED to use this subscription. |
| `authScript` | [`MScript`](./MScript.brief.md) | no |  |  | MScript evaluated at subscribe time for each requested topic, after the role and access-level checks (absoluteRoles holders are checked by it too). |
| `filterScript` | [`MScript`](./MScript.brief.md) | no |  |  | MScript evaluated for each incoming Kafka event before delivery, after the default owner / tenant filter. |

## Constraints

`INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
