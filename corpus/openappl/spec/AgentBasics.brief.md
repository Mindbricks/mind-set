# AgentBasics (brief)

**Level:** `section` · **Family:** [AIAgent](../ontology/families.md#aiagent) (domain `Service`)

Full page: [AgentBasics.md](./AgentBasics.md) · Ontology: [AgentBasics in Part 1](../ontology/AgentBasics.md)

Core identity, execution mode and service placement of the AI agent.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | Unique agent name within the service. |
| `description` | `Text` | yes |  |  | Human-readable description of what this agent does. |
| `executionMode` | `AgentExecutionMode` | yes |  | `task`, `chat`, `orchestrator` | How the agent processes requests: 'task' for one-shot execution, 'chat' for multi-turn conversations with history, 'orchestrator' for coordinating multiple |
| `modality` | `AgentModality` | yes |  | `text`, `vision`, `image`, `audio`, `video` | The primary input/output modality: 'text' for text generation with tool calling, 'vision' for text+image input, 'image'/'audio'/'video' for media generation. |
| `assignedService` | `String` | no |  |  | Service assignment for a project-level agentHub agent (agentHub.aiAgents). |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
