# AgentHarnessSessionSettings (brief)

**Level:** `section` · **Family:** [AgentHarness](../ontology/families.md#agentharness) (domain `AgentHubConfig`)

Full page: [AgentHarnessSessionSettings.md](./AgentHarnessSessionSettings.md) · Ontology: [AgentHarnessSessionSettings in Part 1](../ontology/AgentHarnessSessionSettings.md)

Frontend access and per-user limits of an AgentHarness's sessions.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `allowFrontendSessions` | `Boolean` | no | `true` |  | When true, a signed-in user may start a session with `POST /harnesses/:name/sessions` and follow it; the session acts with that user's token. |
| `maxConcurrentPerUser` | `Integer` | no | `2` |  | How many live sessions one user may hold on this harness at once. |
| `idleTimeoutMinutes` | `Integer` | no | `30` |  | A session with no prompt and no harness activity for this many minutes is ended (status timed_out). |
| `workspaceRetentionDays` | `Integer` | no | `30` |  | A (tenant, user, harness) workspace no session has touched for this many days is removed. |

## Constraints

`VALUE_OUT_OF_RANGE`

Messages and fixes: the full page.
