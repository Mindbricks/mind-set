# AgentHarnessPlugin (brief)

**Level:** `section` · **Family:** [AgentHarness](../ontology/families.md#agentharness) (domain `AgentHubConfig`)

Full page: [AgentHarnessPlugin.md](./AgentHarnessPlugin.md) · Ontology: [AgentHarnessPlugin in Part 1](../ontology/AgentHarnessPlugin.md)

A runtime-native plugin of an AgentHarness, installed into the harness profile at runner build.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | The plugin package name, npm style and optionally scoped (`@scope/name`). |
| `version` | `String` | yes |  |  | One exact semver version, for example `1.4.2`. |
| `source` | `AgentHarnessPluginSource` | no | `"registry"` | `registry`, `npm` | Where the plugin is installed from: `registry` (the runtime's own registry or marketplace) or `npm`. dsh allows both, claude-code allows registry, goose, codex |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`

Messages and fixes: the full page.
