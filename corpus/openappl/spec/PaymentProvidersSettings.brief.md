# PaymentProvidersSettings (brief)

**Level:** `section` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

Full page: [PaymentProvidersSettings.md](./PaymentProvidersSettings.md) · Ontology: [PaymentProvidersSettings in Part 1](../ontology/PaymentProvidersSettings.md)

Container for payment provider configurations — PSPs and merchant-of-record providers.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `paymentProviders` | [`PaymentProvider`](./PaymentProvider.brief.md)[] | no |  |  | List of configured payment providers. |

## Constraints

`DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
