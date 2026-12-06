---
title: AGENT_TURN_LIMIT_LANGUAGE_NOT_SUPPORTED
code: AGENT_TURN_LIMIT_LANGUAGE_NOT_SUPPORTED
severity: error
summary: an agent declares a guest rate limit or a daily message limit that its generation language does not enforce
---

# `AGENT_TURN_LIMIT_LANGUAGE_NOT_SUPPORTED`

Severity: **error**. An agent declares a guest rate limit or a daily message limit that its generation language does not enforce.

<!-- Emitted from: `src/patterns/custom/AIAgent.ts`. Sample message: Agent "venueAssistant" declares endpointSettings.guestRateLimit, which only the nodejs agent routes enforce for now -->

## What it means

The agent sets `endpointSettings.guestRateLimit` (a per-client limit for anonymous callers) or
`guardrails.dailyMessageLimit` (user turns per signed-in user per UTC day). Only the Node.js agent
routes check these limits today. The agent is generated in another language: by its own service, by
the service named in `agentBasics.assignedService`, or by the agentHub. There the routes would accept
the setting and run every call with no limit, so a public agent would be open to one client spending
the whole daily budget. The finding names the agent, the fields, the language and where that language
comes from.

## How to fix

- Generate the service that hosts the agent (its own service, its `assignedService`, or the agentHub)
  in Node.js.
- Or remove `endpointSettings.guestRateLimit` and `guardrails.dailyMessageLimit` and bound the agent
  another way: `authRequired: true`, `guardrails.dailyCostCeilingUsd`, or a rate limit at the ingress
  in front of the route.

## When it may stay

It may not: the build would ship a limit that does nothing. The other languages gain the limits
through their port records; the error goes away for a language once its routes enforce them.

See also the [index of validator codes](./index.md) and [Rules the validator enforces](../validator-rules.md).
