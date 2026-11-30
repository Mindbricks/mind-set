# FiscalPartyConfig (brief)

**Level:** `subsection` · **Family:** [ObjectSettings](../ontology/families.md#objectsettings) (domain `DataObject`)

Full page: [FiscalPartyConfig.md](./FiscalPartyConfig.md) · Ontology: [FiscalPartyConfig in Part 1](../ontology/FiscalPartyConfig.md)

Identity of one party (seller or buyer) on a fiscal document.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `taxIdProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Property of the owning object holding the party's tax identifier (Turkey: VKN or TCKN). |
| `taxIdStaticValue` | `String` | no |  |  | Static tax identifier — the usual binding for the seller party, whose identity is fixed per project. |
| `nameProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Property of the owning object holding the party's legal name. |
| `nameStaticValue` | `String` | no |  |  | Static legal name. |
| `addressProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Property of the owning object holding the party's address as a single text value. |
| `addressStaticValue` | `String` | no |  |  | Static address text. |

## Constraints

`INVALID_PROP_REFER_FORMAT`

Messages and fixes: the full page.
