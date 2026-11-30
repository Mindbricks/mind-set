# VerifyWebhookAction (brief)

**Level:** `section` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [VerifyWebhookAction.md](./VerifyWebhookAction.md) · Ontology: [VerifyWebhookAction in Part 1](../ontology/VerifyWebhookAction.md)

**Extends:** [BusinessApiAction](./BusinessApiAction.brief.md)

Verifies a webhook call of a provider with its signature secret and reads the parameters and writes them to the context.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `providerName` | `String` | no |  |  | Lookup key into projectSettings.paymentProvidersSettings.paymentProviders[].name. |
| `secretKey` | [`MScript`](./MScript.brief.md) | no |  |  | An MScript value to represent or to reach the secret key of the webhook signature. |

## Constraints

`INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.

Example, migration and notes: the full page.
