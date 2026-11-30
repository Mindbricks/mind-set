# Provider catalog: fiscalProvider (brief)

Full page: [fiscalProvider.md](./fiscalProvider.md)

Entries of this family are written with [`FiscalProvider`](../FiscalProvider.brief.md); the keys below are what an entry's `configuration` takes, per `provider` brand.

**Behaviour rules:** what every compiler must do for this family beyond the keys (webhook signatures, field rules, documented quirks) is in [fiscalProvider behaviour](../../guides/providers/fiscal.md).

## Environment names

| Prefix | Key style |
| --- | --- |
| `FISCAL_PROVIDER` | `upperSnake` |

## Brands

| Brand | Keys | Required | Secret |
| --- | --- | --- | --- |
| [`elogo`](#elogo) | 18 | 2 | 2 |
| [`foriba`](#foriba) | 18 | 2 | 2 |
| [`nilvera`](#nilvera) | 17 | 1 | 1 |
| [`izibiz`](#izibiz) | 19 | 2 | 2 |
| [`uyumsoft`](#uyumsoft) | 20 | 2 | 2 |
| [`mock`](#mock) | 15 | 0 | 0 |
| [`custom`](#custom) | 16 | 1 | 1 |

## Credentials

| Entry | Value |
| --- | --- |
| `overlayFamily` | fiscal |
| `credentialSets` | true |
| `credentialModes` | ["auto","sandbox","live","mock"] |
| `mockCredentialMode` | allowed |
| `mockBrand` | mock |
| `liveDetection` | environmentField |
| `credentialScopes` | ["saas"] |
| `scopeField` |  |
| `note` | `liveDetection: environmentField` reads the brand's `environment` key: `production` is live, every other value is sandbox. |

## Brand status

| Entry | status | transport | phase | note |
| --- | --- | --- | --- | --- |
| `elogo` | shipped | native | Faz 3d wave 1 |  |
| `foriba` | shipped | native | Faz 3d wave 1 |  |
| `nilvera` | shipped | native | Faz 3d wave 1 |  |
| `izibiz` | shipped | native | Faz 3d wave 2 |  |
| `uyumsoft` | shipped | native | Faz 3d wave 2 |  |
| `mock` | shipped | native |  | Test double only: simulates fiscal responses without submitting documents to a live fiscal integrator. |
| `custom` | bringYourOwn | native |  | The project must register its own adapter factory for this brand. |

## elogo

| Key | Type | Secret | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- | --- |
| `username` | string | yes | yes |  |  | eLogo API account username. |
| `password` | string | yes | yes |  |  | eLogo API account password. |
| `environment` | enum |  |  | `test` | `test`, `production` | Which eLogo environment the adapter targets. |
| `baseUrl` | string |  |  |  |  | Override for the environment-derived eLogo API base URL — for test harnesses, mock integrator servers and proxies. |
| `sellerTaxId` | string |  |  |  |  | The PROJECT's own seller tax identifier (Turkey: VKN) for the documents this integrator account issues - the platform's legal identity, never a fact about |
| `sellerName` | string |  |  |  |  | The PROJECT's own registered legal name (Turkey: unvan) for the documents this integrator account issues. |
| `sellerAddress` | string |  |  |  |  | The PROJECT's own registered address (Turkey: adres) for the documents this integrator account issues. |
| `sellerDistrict` | string |  |  |  |  | The PROJECT's own registered district (Turkey: ilçe) for the documents this integrator account issues - UBL-TR makes cbc:CitySubdivisionName a MANDATORY |
| `sellerCity` | string |  |  |  |  | The PROJECT's own registered city/province (Turkey: il) for the documents this integrator account issues - UBL-TR makes cbc:CityName a MANDATORY PostalAddress |
| `serialPrefix` | string |  |  |  |  | The 3-uppercase-letter GIB document serial prefix of the e-Arsiv series. |
| `serialSequenceStart` | number |  |  |  |  | The FLOOR of the GIB wire-serial sequence: the first 9-digit sequence number this service may issue under serialPrefix, for an integrator account whose prefix |
| `serialSequenceStartYear` | number |  |  |  |  | The 4-digit YEAR the serialSequenceStart floor belongs to. |
| `eInvoiceSerialPrefix` | string |  |  |  |  | The 3-uppercase-letter GIB document serial prefix of the e-Fatura series. |
| `eInvoiceSerialSequenceStart` | number |  |  |  |  | The FLOOR of the e-Fatura series (eInvoiceSerialPrefix): the first 9-digit sequence number this service may issue under eInvoiceSerialPrefix, with the same |
| `eInvoiceSerialSequenceStartYear` | number |  |  |  |  | The 4-digit YEAR the eInvoiceSerialSequenceStart floor belongs to - the same rule as serialSequenceStartYear, for the e-Fatura series and independent of it. |
| `serialAssignment` | enum |  |  | `platform` | `platform`, `vendor` | Who numbers this entry's fiscal documents. "platform" (the default; unset means the same): the fiscal layer allocates the GIB serial (cbc:ID) from its own |
| `vatExemptionReasonCode` | string |  |  |  |  | GIB KDV exemption reason CODE for zero-amount VAT buckets: the schematron requires cbc:TaxExemptionReasonCode + cbc:TaxExemptionReason on every 0015 KDV bucket |
| `vatExemptionReason` | string |  |  |  |  | GIB KDV exemption reason TEXT paired with vatExemptionReasonCode, stamped on the same zero-amount 0015 buckets. |

## foriba

| Key | Type | Secret | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- | --- |
| `clientId` | string | yes | yes |  |  | Sovos Indirect Tax API app key (client id). |
| `clientSecret` | string | yes | yes |  |  | Sovos Indirect Tax API app secret (OAuth2 client_credentials pair). |
| `environment` | enum |  |  | `test` | `test`, `production` | Which Sovos environment the adapter targets (api-test.sovos.com or api.sovos.com; self-serve sandbox signup at account-test.sovos.com). |
| `baseUrl` | string |  |  |  |  | Override for the environment-derived Sovos API base URL - for test harnesses, mock integrator servers and proxies. |

Same rows as under [elogo](#elogo): `sellerTaxId`, `sellerName`, `sellerAddress`, `sellerDistrict`, `sellerCity`, `serialPrefix`, `serialSequenceStart`, `serialSequenceStartYear`, `eInvoiceSerialPrefix`, `eInvoiceSerialSequenceStart`, `eInvoiceSerialSequenceStartYear`, `serialAssignment`, `vatExemptionReasonCode`, `vatExemptionReason`.

## nilvera

| Key | Type | Secret | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- | --- |
| `apiKey` | string | yes | yes |  |  | Nilvera API key. |
| `environment` | enum |  |  | `test` | `test`, `production` | Which Nilvera environment the adapter targets. |
| `baseUrl` | string |  |  |  |  | Override for the environment-derived Nilvera API base URL — for test harnesses, mock integrator servers and proxies. |

Same rows as under [elogo](#elogo): `sellerTaxId`, `sellerName`, `sellerAddress`, `sellerDistrict`, `sellerCity`, `serialPrefix`, `serialSequenceStart`, `serialSequenceStartYear`, `eInvoiceSerialPrefix`, `eInvoiceSerialSequenceStart`, `eInvoiceSerialSequenceStartYear`, `serialAssignment`, `vatExemptionReasonCode`, `vatExemptionReason`.

## izibiz

| Key | Type | Secret | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- | --- |
| `username` | string | yes | yes |  |  | IZIBIZ API account username. |
| `password` | string | yes | yes |  |  | IZIBIZ API account password. |
| `senderAlias` | string |  |  |  |  | Registered sender alias (etiket) the documents are issued from - the seller's GIB mailbox identifier. |
| `environment` | enum |  |  | `test` | `test`, `production` | Which IZIBIZ environment the adapter targets. |
| `baseUrl` | string |  |  |  |  | Override for the environment-derived IZIBIZ API base URL - for test harnesses, mock integrator servers and proxies. |

Same rows as under [elogo](#elogo): `sellerTaxId`, `sellerName`, `sellerAddress`, `sellerDistrict`, `sellerCity`, `serialPrefix`, `serialSequenceStart`, `serialSequenceStartYear`, `eInvoiceSerialPrefix`, `eInvoiceSerialSequenceStart`, `eInvoiceSerialSequenceStartYear`, `serialAssignment`, `vatExemptionReasonCode`, `vatExemptionReason`.

## uyumsoft

| Key | Type | Secret | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- | --- |
| `username` | string | yes | yes |  |  | Uyumsoft API account username. |
| `password` | string | yes | yes |  |  | Uyumsoft API account password. |
| `senderAlias` | string |  |  |  |  | Registered sender alias (etiket) the documents are issued from - the seller's GIB mailbox identifier. |
| `environment` | enum |  |  | `test` | `test`, `production` | Which Uyumsoft environment the adapter targets. |
| `baseUrl` | string |  |  |  |  | Override for the environment-derived Uyumsoft API base URL - for test harnesses, mock integrator servers and proxies. |
| `eArchiveInternetSerialPrefix` | string |  |  |  |  | Vendor numbering only (serialAssignment "vendor"): the 3-uppercase-letter prefix of the integrator account's e-Arsiv INTERNET-SALE series. |

Same rows as under [elogo](#elogo): `sellerTaxId`, `sellerName`, `sellerAddress`, `sellerDistrict`, `sellerCity`, `serialPrefix`, `serialSequenceStart`, `serialSequenceStartYear`, `eInvoiceSerialPrefix`, `eInvoiceSerialSequenceStart`, `eInvoiceSerialSequenceStartYear`, `serialAssignment`, `vatExemptionReasonCode`, `vatExemptionReason`.

## mock

Same rows as under [elogo](#elogo): `sellerTaxId`, `sellerName`, `sellerAddress`, `sellerDistrict`, `sellerCity`, `serialPrefix`, `serialSequenceStart`, `serialSequenceStartYear`, `eInvoiceSerialPrefix`, `eInvoiceSerialSequenceStart`, `eInvoiceSerialSequenceStartYear`, `serialAssignment`, `vatExemptionReasonCode`, `vatExemptionReason`.

Same rows as under [uyumsoft](#uyumsoft): `eArchiveInternetSerialPrefix`.

## custom

| Key | Type | Secret | Required | Description |
| --- | --- | --- | --- | --- |
| `baseUrl` | string |  | yes | Custom fiscal gateway base URL. |
| `apiKey` | string | yes |  | Optional API key. |

Same rows as under [elogo](#elogo): `sellerTaxId`, `sellerName`, `sellerAddress`, `sellerDistrict`, `sellerCity`, `serialPrefix`, `serialSequenceStart`, `serialSequenceStartYear`, `eInvoiceSerialPrefix`, `eInvoiceSerialSequenceStart`, `eInvoiceSerialSequenceStartYear`, `serialAssignment`, `vatExemptionReasonCode`, `vatExemptionReason`.
