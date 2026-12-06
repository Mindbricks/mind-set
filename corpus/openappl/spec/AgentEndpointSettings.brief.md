# AgentEndpointSettings (brief)

**Level:** `section` · **Family:** [AIAgent](../ontology/families.md#aiagent) (domain `Service`)

Full page: [AgentEndpointSettings.md](./AgentEndpointSettings.md) · Ontology: [AgentEndpointSettings in Part 1](../ontology/AgentEndpointSettings.md)

Controls how the agent is exposed as an API endpoint.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `hasRestEndpoint` | `Boolean` | no | `true` |  | When true, generates a POST REST endpoint at /agents/{name} (or custom basePath). |
| `hasSseEndpoint` | `Boolean` | no | `true` |  | When true, generates a POST SSE endpoint at /agents/{name}/stream. |
| `basePath` | `String` | no |  |  | Custom base path override for the agent's endpoints. |
| `authRequired` | `Boolean` | no | `true` |  | When true, the agent's endpoints require a valid JWT token. |
| `chatSurfaces` | [`ChatSurfaceSettings`](./ChatSurfaceSettings.brief.md)[] | no |  |  | Chat-surface interfaces for the agent - exposes it over messaging apps (Telegram, WhatsApp) alongside the REST/SSE interfaces. |
| `surfaces` | `AgentSurfaceType`[] | no |  | `rest`, `sse`, `telegram`, `whatsapp`, `videoRoom`, `kafka` | Declarative surface registry for the agent (docs/ADR-aiagent-chat-surfaces.md 'Surface registry'). |
| `guestRateLimit` | [`AgentGuestRateLimit`](./AgentGuestRateLimit.brief.md) | no |  |  | Opt-in per-client rate limit for GUEST (anonymous) callers of this agent's REST and SSE routes (AgentGuestRateLimit). |

## Constraints

`INVALID_ENUM_VALUE`, `DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
