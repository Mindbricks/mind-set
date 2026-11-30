# PdfTemplate (brief)

**Level:** `section` · **Family:** [ServiceLibrary](../ontology/families.md#servicelibrary) (domain `Service`)

Full page: [PdfTemplate.md](./PdfTemplate.md) · Ontology: [PdfTemplate in Part 1](../ontology/PdfTemplate.md)

Defines a PDF rendering template used by `RenderPdfAction` to produce styled PDFs (e.g., invoices, receipts, statements).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | The unique name of the PDF template. |
| `description` | `Text` | no |  |  | A brief description of the template's purpose (e.g., 'Customer invoice with VAT breakdown'). |
| `parser` | `String` | no | `"ejs"` |  | The template rendering engine. |
| `bodyTemplate` | `Text` | yes |  |  | The main EJS template producing the body HTML of the PDF. |
| `headerTemplate` | `Text` | no |  |  | Optional EJS template producing repeating page-header HTML. |
| `footerTemplate` | `Text` | no |  |  | Optional EJS template producing repeating page-footer HTML. |
| `paperSize` | `PaperSize` | no | `"A4"` | `A4`, `A3`, `A5`, `Letter`, `Legal`, `Tabloid` | Default paper size for this template. |
| `orientation` | `Orientation` | no | `"portrait"` | `portrait`, `landscape` | Default page orientation for this template. |
| `margin` | [`PaperMargin`](./PaperMargin.brief.md) | no |  |  | Default page margins (millimeters) for this template. |
| `metadata` | [`PdfMetadata`](./PdfMetadata.brief.md) | no |  |  | PDF document metadata embedded in the output file. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
