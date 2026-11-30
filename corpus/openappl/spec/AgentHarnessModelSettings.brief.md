# AgentHarnessModelSettings (brief)

**Level:** `section` · **Family:** [AgentHarness](../ontology/families.md#agentharness) (domain `AgentHubConfig`)

Full page: [AgentHarnessModelSettings.md](./AgentHarnessModelSettings.md) · Ontology: [AgentHarnessModelSettings in Part 1](../ontology/AgentHarnessModelSettings.md)

The model an AgentHarness runs on, and how the session authenticates to it.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `providerName` | `String` | yes |  |  | Name of an AI provider entry in projectSettings.aiProvidersSettings.aiProviders[]. |
| `auth` | `AgentHarnessModelAuth` | no | `"providerKey"` | `providerKey`, `userSubscription` | How a session authenticates to the model. `providerKey` (the default): the runner's model gateway adds the provider key resolved for the session owner (user |
| `model` | `String` | no |  |  | The model id the harness requests, for example `deepseek-chat` or `claude-sonnet-4-5`. |
| `maxTurns` | `Integer` | no |  |  | Upper bound on model turns in one session. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`, `VALUE_OUT_OF_RANGE`

Messages and fixes: the full page.
