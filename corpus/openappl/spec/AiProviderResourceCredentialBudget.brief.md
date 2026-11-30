# AiProviderResourceCredentialBudget (brief)

**Level:** `subsection` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

Full page: [AiProviderResourceCredentialBudget.md](./AiProviderResourceCredentialBudget.md) · Ontology: [AiProviderResourceCredentialBudget in Part 1](../ontology/AiProviderResourceCredentialBudget.md)

The per-row spend limit of the resource level.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `dailyCostCeilingUsd` | `Double` | no |  |  | Maximum estimated spend in USD per row per UTC day on that row's key, priced from the same model price table as the agent cost ceilings; a positive number. |

## Constraints

`VALUE_OUT_OF_RANGE`

Messages and fixes: the full page.
