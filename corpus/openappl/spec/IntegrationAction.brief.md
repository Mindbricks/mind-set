# IntegrationAction (brief)

**Level:** `section` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [IntegrationAction.md](./IntegrationAction.md) · Ontology: [IntegrationAction in Part 1](../ontology/IntegrationAction.md)

**Extends:** [BusinessApiAction](./BusinessApiAction.brief.md)

Calls a third-party API integration from the platform integration catalog (e.g., AWS S3, Stripe, Google Maps).

### Runtime helpers callable from your code

| Helper | How your code reaches it | What it does | Languages |
| --- | --- | --- | --- |
| `callIntegration` | `const { callIntegration } = require("common")` | Call an integration method from your code, through the same project MCP-BFF bridge | nodejs |
| `IntegrationBridgeError` | `const { IntegrationBridgeError } = require("common")` | The error class for recognized integration bridge error envelopes; other transport errors can | nodejs |

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `provider` | `String` | yes |  |  | The provider key identifying the integration to call (e.g., `amazonS3`, `Stripe`, `googleMaps`). |
| `action` | `String` | yes |  |  | The specific action or method to invoke on the integration provider. |
| `parameters` | [`IntegrationParameter`](./IntegrationParameter.brief.md)[] | no |  |  | An array of parameter objects that define the inputs to pass to the integration action. |

## Constraints

`REQUIRED_FIELD_MISSING`, `DUPLICATE_ASSET_NAME`, `INTEGRATION_METHOD_NOT_FOUND`, `INTEGRATION_MISSING_REQUIRED_PARAM`, `INTEGRATION_PROVIDER_NOT_IN_PROJECT`, `INTEGRATION_REF_AMBIGUOUS`

Messages and fixes: the full page.

Example, migration and notes: the full page.
