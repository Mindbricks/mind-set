# AgentGuestRateLimit

**Level:** `subsection` · **Family:** [AIAgent](../ontology/families.md#aiagent) (domain `Service`)

**Ontology:** [AgentGuestRateLimit in Part 1](../ontology/AgentGuestRateLimit.md)

Per-client rate limit for guest (anonymous) callers of an agent's REST and SSE routes, declared on endpointSettings.guestRateLimit. Fixed windows per agent and per client address: a UTC minute for perMinute and a UTC day for perDay. Set at least one of the two; a section with neither limits nothing.

## Properties

| Name | Type | Required | Default | Allowed values | Details | Description |
| --- | --- | --- | --- | --- | --- | --- |
| `perMinute` | `Integer` | no |  |  | min 1 | Maximum guest calls one client address may make to this agent per UTC minute (REST and SSE together). The call that exceeds it answers 429 AGENT_GUEST_RATE_LIMITED with Retry-After set to the seconds left in the minute. Null = no per-minute limit. |
| `perDay` | `Integer` | no |  |  | min 1 | Maximum guest calls one client address may make to this agent per UTC day (REST and SSE together). The call that exceeds it answers 429 AGENT_GUEST_RATE_LIMITED with Retry-After set to the seconds left until 00:00 UTC. A call refused by perMinute is not counted here. Null = no daily limit. |
| `trustedProxyHops` | `Integer` | no | `0` |  | min 0 | How many reverse proxies in front of the service are TRUSTED to append the client address to X-Forwarded-For (an ingress controller, a load balancer). 0 (the default) = X-Forwarded-For is ignored and the client is the socket address, which behind a proxy is the proxy itself: every guest then shares ONE counter, so set this to the real number of hops of the deployment. N > 0 = the client is the address N hops back from the socket (the entry the outermost trusted proxy wrote); anything a client put into X-Forwarded-For itself sits further left and never changes its key. A value larger than the real hop count lets a client choose its own key, so do not overstate it. |

## Constraints

Property rules:

- `perMinute` must be at least 1. (`VALUE_OUT_OF_RANGE`)
- `perDay` must be at least 1. (`VALUE_OUT_OF_RANGE`)
- `trustedProxyHops` must be at least 0. (`VALUE_OUT_OF_RANGE`)
