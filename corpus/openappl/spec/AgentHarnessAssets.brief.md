# AgentHarnessAssets (brief)

**Level:** `section` · **Family:** [AgentHarness](../ontology/families.md#agentharness) (domain `AgentHubConfig`)

Full page: [AgentHarnessAssets.md](./AgentHarnessAssets.md) · Ontology: [AgentHarnessAssets in Part 1](../ontology/AgentHarnessAssets.md)

Skills, documents and scripts of an AgentHarness.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `skills` | `String`[] | no |  |  | Skill folders (each holding a SKILL.md) under `harness/<name>/skills/`, for example `harness/kycCheck/skills/kyc`. |
| `documents` | `String`[] | no |  |  | Reference documents under `harness/<name>/docs/`, for example `harness/kycCheck/docs/policy.md`. |
| `scripts` | `String`[] | no |  |  | Scripts the harness may run inside its sandbox, under `harness/<name>/scripts/`, for example `harness/kycCheck/scripts/score.py`. |

## Constraints

No rule beyond the property types is attributed to this pattern.
