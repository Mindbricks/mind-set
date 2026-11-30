# FiscalInternetSaleConfig (brief)

**Level:** `subsection` · **Family:** [ObjectSettings](../ontology/families.md#objectsettings) (domain `DataObject`)

Full page: [FiscalInternetSaleConfig.md](./FiscalInternetSaleConfig.md) · Ontology: [FiscalInternetSaleConfig in Part 1](../ontology/FiscalInternetSaleConfig.md)

Bindings sourcing the internet-sales content of a fiscal document from the owning DataObject.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `paymentMethodProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Property of the owning object holding how the buyer paid. |
| `paymentMethodStaticValue` | `String` | no |  |  | Static payment method — for single-method shops. |
| `paymentDateProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Property of the owning object holding the payment date (a date property or ISO 8601 text). |
| `shipmentCarrierProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Legacy: property of the owning object holding the carrier's name. |
| `shipmentCarrierStaticValue` | `String` | no |  |  | Legacy: static carrier name for single-carrier shops, used when shipmentCarrierProperty is unset or empty on the row. |
| `shipmentDateProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Property of the owning object holding the shipment (despatch) date (a date property or ISO 8601 text). |
| `websiteStaticValue` | `String` | no |  |  | The sales website address the document reports (e.g. www.example.com). |
| `carrierMode` | `FiscalCarrierMode` | no | `null` | `carrierCompany`, `selfDelivery`, `noShipment` | How the goods of an internet sale reach the buyer, which decides the carrier party (cac:CarrierParty) the document names. carrierCompany: a shipping company |
| `carrierDataObject` | [`LocalDataObjectName`](./LocalDataObjectName.brief.md) | no |  |  | The designer's carrier data object - the carrier-company settings, one row per shipping company - the carrier party is read from. |
| `carrierRefProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Property of the owning object holding the id of the carrier row (a row of carrierDataObject) that ships this sale. |
| `carrierTitleProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Property of the carrier data object holding the carrier's legal title (unvan), written as the carrier party's name in cac:PartyName (an 11-digit TCKN carrier |
| `carrierTaxIdProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Property of the carrier data object holding the carrier's tax id - a 10-digit VKN for a company or an 11-digit TCKN for a person. |
| `carrierAddressProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Optional: property of the carrier data object holding the carrier's street address (cbc:StreetName of the carrier party's PostalAddress). |
| `carrierDistrictProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Optional: property of the carrier data object holding the carrier's district (ilce, cbc:CitySubdivisionName). |
| `carrierCityProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Optional: property of the carrier data object holding the carrier's city (il, cbc:CityName). |
| `carrierTitleStaticValue` | `String` | no |  |  | Static carrier legal title - for a single-carrier shop that needs no carrier data object. |
| `carrierTaxIdStaticValue` | `String` | no |  |  | Static carrier tax id (10-digit VKN or 11-digit TCKN) - for a single-carrier shop that needs no carrier data object. |
| `trackingNumberProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Property of the owning object holding the shipment tracking number the carrier issued, written as cac:Delivery/cbc:TrackingID. |

## Constraints

`INVALID_ENUM_VALUE`, `INVALID_PROP_REFER_FORMAT`, `INVALID_LOCAL_DATA_OBJECT_NAME_FORMAT`

Messages and fixes: the full page.
