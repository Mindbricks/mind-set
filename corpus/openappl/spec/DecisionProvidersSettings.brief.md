# DecisionProvidersSettings (brief)

**Level:** `section` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

Full page: [DecisionProvidersSettings.md](./DecisionProvidersSettings.md) · Ontology: [DecisionProvidersSettings in Part 1](../ontology/DecisionProvidersSettings.md)

Container for calibrated decision provider configurations — System One models that answer typed questions about a piece of state with a calibrated probability (docs/ADR-decision-layer-system-one.md).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `decisionProviders` | [`DecisionProvider`](./DecisionProvider.brief.md)[] | no |  |  | List of configured decision providers. |

## Constraints

`DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
