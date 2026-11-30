# FiscalizeAction (brief)

**Level:** `section` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [FiscalizeAction.md](./FiscalizeAction.md) · Ontology: [FiscalizeAction in Part 1](../ontology/FiscalizeAction.md)

**Extends:** [BusinessApiAction](./BusinessApiAction.brief.md)

Drives the regulatory fiscalization lifecycle for a fiscalization-enabled DataObject through the generated per-object FiscalizationManager. `operation` picks the step: submit (serialize the finalized invoice snapshot and submit it through the jurisdiction policy pipeline), cancel (the network's cancellation flow for an accepted document), or queryStatus (a one-shot provider poll dispatched through the same event path the status cron uses).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `operation` | `FiscalOperation` | no | `"submit"` | `submit`, `cancel`, `queryStatus`, `resubmit` | The fiscal operation to perform: submit \| cancel \| queryStatus \| resubmit. |
| `providerName` | `String` | no |  |  | Lookup key into projectSettings.fiscalProvidersSettings.fiscalProviders[].name - a design-time capability check. |
| `sourceIdProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | operation=submit: property holding the SOURCE row id whose finalized invoice is fiscalized. |
| `fiscalDocumentIdProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Required for cancel / queryStatus / resubmit: property holding the fiscal document id (the sys_<X>FiscalDocument row id) to operate on. |
| `reasonProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | operation=cancel: optional property holding the cancellation reason. |

## Constraints

`INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`, `INVALID_PROP_REFER_FORMAT`, `FISCAL_ACTION_MISSING_DOCUMENT_ID`, `FISCAL_ACTION_PROVIDER_MISMATCH`, `FISCALIZATION_NOT_CONFIGURED`, `UNKNOWN_FISCAL_PROVIDER`

Messages and fixes: the full page.

Example, migration and notes: the full page.
