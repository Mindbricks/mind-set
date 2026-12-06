# AgentGuestRateLimit (brief)

**Level:** `subsection` · **Family:** [AIAgent](../ontology/families.md#aiagent) (domain `Service`)

Full page: [AgentGuestRateLimit.md](./AgentGuestRateLimit.md) · Ontology: [AgentGuestRateLimit in Part 1](../ontology/AgentGuestRateLimit.md)

Per-client rate limit for guest (anonymous) callers of an agent's REST and SSE routes, declared on endpointSettings.guestRateLimit.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `perMinute` | `Integer` | no |  |  | Maximum guest calls one client address may make to this agent per UTC minute (REST and SSE together). |
| `perDay` | `Integer` | no |  |  | Maximum guest calls one client address may make to this agent per UTC day (REST and SSE together). |
| `trustedProxyHops` | `Integer` | no | `0` |  | How many reverse proxies in front of the service are TRUSTED to append the client address to X-Forwarded-For (an ingress controller, a load balancer). 0 (the |

## Constraints

`VALUE_OUT_OF_RANGE`

Messages and fixes: the full page.
