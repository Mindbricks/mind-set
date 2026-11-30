# IntegrationParameter (brief)

**Level:** `subsection` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [IntegrationParameter.md](./IntegrationParameter.md) · Ontology: [IntegrationParameter in Part 1](../ontology/IntegrationParameter.md)

Defines a single named input to be passed to a native integration provider action.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `parameterName` | `String` | yes |  |  | The name of the parameter as expected by the integration action (e.g., `bucketName`, `filePath`, `email`). |
| `parameterValue` | [`MScript`](./MScript.brief.md) | yes |  |  | An MScript expression that resolves to the parameter value. |

## Constraints

`REQUIRED_FIELD_MISSING`

Messages and fixes: the full page.
