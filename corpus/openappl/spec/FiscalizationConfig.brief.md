# FiscalizationConfig (brief)

**Level:** `subsection` · **Family:** [ObjectSettings](../ontology/families.md#objectsettings) (domain `DataObject`)

Full page: [FiscalizationConfig.md](./FiscalizationConfig.md) · Ontology: [FiscalizationConfig in Part 1](../ontology/FiscalizationConfig.md)

Configuration for regulatory fiscalization on a DataObject.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `fiscalProviderName` | `String` | no |  |  | Name of the configured FiscalProvider this object's documents are submitted through. |
| `jurisdiction` | `String` | no |  |  | ISO 3166-1 alpha-2 country code driving fiscal policy selection (e.g. 'TR'). |
| `sellerParty` | [`FiscalPartyConfig`](./FiscalPartyConfig.brief.md) | no |  |  | Identity of the document ISSUER (the platform operator or tenant company): tax id, legal name, address. |
| `buyerParty` | [`FiscalPartyConfig`](./FiscalPartyConfig.brief.md) | no |  |  | Identity of the document RECIPIENT: tax id, legal name, address. |
| `lookupIndividuals` | `Boolean` | no | `true` |  | Registry lookup for INDIVIDUAL (personal) buyer tax ids - ON by default. |
| `internetSale` | [`FiscalInternetSaleConfig`](./FiscalInternetSaleConfig.brief.md) | no |  |  | Bindings for the e-commerce (internet sales) content some reporting regimes require on the document. |
| `documentTypeMap` | [`MScript`](./MScript.brief.md) | no |  |  | Optional MScript expression that overrides the fiscal document type per row (e.g. mapping a transaction kind to invoice, creditNote or receipt). |
| `originalRefProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Property of this object holding the id of the ORIGINAL row a credit-note row returns: another row of this object, the one whose invoice was fiscalized. |
| `useCommercialInvoiceProfile` | `Boolean` | no |  |  | Selects the jurisdiction's COMMERCIAL exchange profile for network-delivered documents. |
| `submitPolicy` | `FiscalSubmitPolicy` | no | `"onInvoiceFinalized"` | `onInvoiceFinalized`, `manual` | Declarative submission trigger — codegen wires the dispatcher accordingly. `onInvoiceFinalized` (the default): the fiscal pipeline runs when this object's |
| `submitCondition` | [`MScript`](./MScript.brief.md) | no |  |  | Optional MScript guard evaluated before an automatic submitPolicy trigger fires (e.g. only fiscalize domestic sales). |
| `onFiscalError` | `OnFiscalError` | no |  | `continueRoute`, `throwError` | Determines the system's behavior when a fiscal pipeline step fails. 'continueRoute' logs the failure on the fiscal document and lets the surrounding flow |
| `lifecycleHooks` | [`FiscalLifecycleHook`](./FiscalLifecycleHook.brief.md)[] | no |  |  | Designer-authored MScript handlers fired as the fiscal document state machine advances (afterFiscalSubmitted, afterFiscalAccepted, afterFiscalRejected |

## Constraints

`INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`, `INVALID_PROP_REFER_FORMAT`, `DUPLICATE_ASSET_NAME`, `FISCAL_BUYER_NAME_UNBOUND`, `FISCAL_CREDIT_NOTE_ORIGINAL_UNBOUND`, `FISCAL_INBOUND_TENANT_UNSUPPORTED`, `FISCAL_INTERNET_SALE_BINDINGS_RECOMMENDED`, `FISCAL_INTERNET_SALE_CARRIER_BINDING_INCOMPLETE`, `FISCAL_INTERNET_SALE_CARRIER_IGNORED`, `FISCAL_INTERNET_SALE_CARRIER_OBJECT_NOT_FOUND`, `FISCAL_INTERNET_SALE_CARRIER_TENANT_UNREACHABLE`, `FISCAL_INTERNET_SALE_CARRIER_UNBOUND`, `FISCAL_LOOKUP_INDIVIDUALS_NO_LOOKUP`, `FISCAL_SELLER_PARTY_UNBOUND`, `FISCAL_SUBMIT_POLICY_UNTRIGGERABLE`, `FISCALIZATION_JURISDICTION_INVALID`, `FISCALIZATION_JURISDICTION_REQUIRED`, `FISCALIZATION_JURISDICTION_UNSUPPORTED`

Messages and fixes: the full page.
