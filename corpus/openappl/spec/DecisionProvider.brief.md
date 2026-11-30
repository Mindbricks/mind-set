# DecisionProvider (brief)

**Level:** `subsection` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

Full page: [DecisionProvider.md](./DecisionProvider.md) · Ontology: [DecisionProvider in Part 1](../ontology/DecisionProvider.md)

A named calibrated decision provider configuration.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | Unique provider identifier within the project. |
| `provider` | `DecisionProviderType` | no | `"typesafe"` | `typesafe`, `custom`, `mock` | The backend provider implementation. |
| `capabilities` | [`DecisionCapabilities`](./DecisionCapabilities.brief.md) | no |  |  | Per-entry capability flags. |
| `configuration` | [`DecisionProviderConfig`](./DecisionProviderConfig.brief.md) | no |  |  | Provider credentials and settings. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`, `DECISION_CONFIG_LIST_CANONICALIZED`, `UNIQUE_DECISION_PROVIDER_NAME`

Messages and fixes: the full page.
