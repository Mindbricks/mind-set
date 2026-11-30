# AgentChatSettings (brief)

**Level:** `section` · **Family:** [AIAgent](../ontology/families.md#aiagent) (domain `Service`)

Full page: [AgentChatSettings.md](./AgentChatSettings.md) · Ontology: [AgentChatSettings in Part 1](../ontology/AgentChatSettings.md)

Conversation history management for chat-mode agents.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `historyStorage` | `AgentHistoryStorage` | yes |  | `memory`, `database` | Where conversation history is persisted: 'memory' for in-process storage (fast but lost on restart), 'database' for persistent storage (survives restarts |
| `maxHistoryMessages` | `Integer` | no | `100` |  | Read window of the conversation history: the most recent stored messages read into a new run (turn-aware: the window starts on a user message and never splits |
| `summarizeAfter` | `Integer` | no | `0` |  | When the conversation exceeds this many messages, the runtime summarizes the OLDER turns (everything except the pinned recent window) into a single context |
| `refreshSystemPrompt` | `Boolean` | no | `false` |  | When true, the system message pipeline is re-evaluated on every conversation turn. |
| `pinnedRecentMessages` | `Integer` | no | `4` |  | Number of most-recent conversation messages that are ALWAYS kept verbatim (never summarized or dropped) during context compaction, in addition to the system |
| `maxToolResultCharsInHistory` | `Integer` | no | `0` |  | Cap for tool results in the conversation history a chat agent REPLAYS. |
| `retentionDays` | `Integer` | no | `null` |  | Retention window in days for the stored conversations of this chat agent (historyStorage database). |
| `confidential` | `Boolean` | no | `false` |  | Marks the agent's conversations as CONFIDENTIAL. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `VALUE_OUT_OF_RANGE`

Messages and fixes: the full page.
