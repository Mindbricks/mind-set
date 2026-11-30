# FiscalProvidersSettings (brief)

**Level:** `section` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

Full page: [FiscalProvidersSettings.md](./FiscalProvidersSettings.md) · Ontology: [FiscalProvidersSettings in Part 1](../ontology/FiscalProvidersSettings.md)

Container for fiscal provider configurations - the integrators that submit documents into a government's fiscal infrastructure (e-invoice, e-archive, real-time reporting).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `fiscalProviders` | [`FiscalProvider`](./FiscalProvider.brief.md)[] | no |  |  | List of configured fiscal providers. |

## Constraints

`DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
