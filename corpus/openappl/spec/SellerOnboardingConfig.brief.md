# SellerOnboardingConfig (brief)

**Level:** `subsection` · **Family:** [ObjectSettings](../ontology/families.md#objectsettings) (domain `DataObject`)

Full page: [SellerOnboardingConfig.md](./SellerOnboardingConfig.md) · Ontology: [SellerOnboardingConfig in Part 1](../ontology/SellerOnboardingConfig.md)

Role-to-property map that lets the FRAMEWORK PROVISION a seller's connected sub-merchant account (level 2), instead of a designer hand-pasting a provider-side key into `sellerAccountProperty`. `sellerAccountProperty` says where the minted account id LIVES; this block says where the facts it is minted FROM come from.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `legalNameProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Property of the owning object holding the seller's LEGAL name - the registered company title for a company seller, the trading name for a sole proprietor. |
| `taxIdProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Property of the owning object holding the seller's CORPORATE tax number (Turkey: VKN). |
| `taxOfficeProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Property of the owning object holding the tax office (Turkey: vergi dairesi) the seller's tax number is registered with. |
| `addressProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Property of the owning object holding the seller's address as a single text value. iyzico requires it for EVERY sub-merchant type - proven by the MasaV6 sandbox |
| `ibanProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Property of the owning object holding the seller's settlement IBAN. |
| `identityNumberProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Property of the owning object holding the seller's NATIONAL identity number (Turkey: TCKN). |
| `contactNameProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Property of the owning object holding the contact person's given name. |
| `contactSurnameProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Property of the owning object holding the contact person's family name. |
| `sellerTypeProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Property of the owning object holding the seller's LEGAL FORM, written in the bound brand's own sub-merchant vocabulary - the SAME vocabulary |
| `emailProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Property of the owning object holding the seller's contact e-mail. |
| `gsmProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Property of the owning object holding the seller's mobile phone number in the vendor's expected format (iyzico wire field `gsmNumber`). |

## Constraints

`INVALID_PROP_REFER_FORMAT`

Messages and fixes: the full page.
