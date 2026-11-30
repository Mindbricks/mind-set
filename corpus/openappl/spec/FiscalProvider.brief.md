# FiscalProvider (brief)

**Level:** `subsection` · **Family:** [ProjectSettings](../ontology/families.md#projectsettings) (domain `Project`)

Full page: [FiscalProvider.md](./FiscalProvider.md) · Ontology: [FiscalProvider in Part 1](../ontology/FiscalProvider.md)

A named fiscal provider configuration.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | Unique provider identifier within the project. |
| `provider` | `FiscalProviderType` | yes |  | `elogo`, `foriba`, `nilvera`, `izibiz`, `uyumsoft`, `mock`, `custom` | The backend provider implementation. |
| `network` | `FiscalNetworkType` | no |  | `GIB`, `SDI`, `KSEF`, `ZATCA`, `DIAN`, `IRP`, `NAV` | The government fiscal infrastructure this entry submits into (informational plus validation input — the adapter, not the blueprint, owns the wire protocol). |
| `capabilities` | [`FiscalCapabilities`](./FiscalCapabilities.brief.md) | no |  |  | Per-entry capability flags. |
| `configuration` | [`DataMapSimpleItem`](./DataMapSimpleItem.brief.md)[] | no |  |  | Free-form key/value list of provider-specific credentials and settings. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`, `DUPLICATE_ASSET_NAME`, `UNIQUE_FISCAL_PROVIDER_NAME`

Messages and fixes: the full page.
