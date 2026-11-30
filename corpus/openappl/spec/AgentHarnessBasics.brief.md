# AgentHarnessBasics (brief)

**Level:** `section` · **Family:** [AgentHarness](../ontology/families.md#agentharness) (domain `AgentHubConfig`)

Full page: [AgentHarnessBasics.md](./AgentHarnessBasics.md) · Ontology: [AgentHarnessBasics in Part 1](../ontology/AgentHarnessBasics.md)

Identity of an AgentHarness: its unique name, description, runtime and enabled flag.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | Unique harness name within the hub (codeName). |
| `description` | `Text` | no |  |  | What the harness is for. |
| `runtime` | `AgentHarnessRuntime` | no | `"dsh"` | `dsh`, `goose`, `codex`, `claude-code`, `opencode` | The harness runtime: `dsh` (DeepSeek Harness, the default), `goose`, `codex`, `claude-code` or `opencode`. |
| `enabled` | `Boolean` | no | `true` |  | When false, the harness is kept in the blueprint but not served: no sessions start and its triggers do not consume. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
