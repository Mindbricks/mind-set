# AgentGuestRateLimit

**Level:** `subsection` · **Family:** [AIAgent](./families.md#aiagent) (domain `Service`)

**Specification:** [AgentGuestRateLimit in Part 2](../spec/AgentGuestRateLimit.md)

Per-client rate limit for guest (anonymous) callers of an agent's REST and SSE routes, declared on endpointSettings.guestRateLimit. Fixed windows per agent and per client address: a UTC minute for perMinute and a UTC day for perDay. Set at least one of the two; a section with neither limits nothing.

## Contained in

- [AgentEndpointSettings](./AgentEndpointSettings.md) as `guestRateLimit`

## Contains

No other pattern: every property is a value or a reference.

## References

None: no property names another pattern instance.

## Referenced by

No property of another pattern names this pattern.
