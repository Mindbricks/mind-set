# RenderPdfAction (brief)

**Level:** `section` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [RenderPdfAction.md](./RenderPdfAction.md) · Ontology: [RenderPdfAction in Part 1](../ontology/RenderPdfAction.md)

**Extends:** [BusinessApiAction](./BusinessApiAction.brief.md)

Renders a PDF from a `PdfTemplate` + input data, or from pre-rendered HTML.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `pdfTemplate` | `String` | no |  |  | Name of a PdfTemplate defined in this service's ServiceLibrary. |
| `inputData` | [`MScript`](./MScript.brief.md) | no |  |  | An MScript expression evaluating to the data passed into the EJS template. |
| `html` | [`MScript`](./MScript.brief.md) | no |  |  | An MScript expression evaluating to a fully-rendered HTML string. |
| `paperSize` | `PaperSize` | no |  | `A4`, `A3`, `A5`, `Letter`, `Legal`, `Tabloid` | Optional per-call override of the template's paper size. |
| `orientation` | `Orientation` | no |  | `portrait`, `landscape` | Optional per-call override of the template's orientation. |
| `margin` | [`PaperMargin`](./PaperMargin.brief.md) | no |  |  | Optional per-call override of the template's margins. |
| `fileName` | [`MScript`](./MScript.brief.md) | no |  |  | MScript expression evaluating to the file name used both when the PDF is attached to an email and when it is sent to the client (e.g. |
| `sendToClient` | `Boolean` | no | `false` |  | If true, the generated PDF is returned to the client as a downloadable attachment in the API response. |

## Constraints

`INVALID_ENUM_VALUE`, `PDF_TEMPLATE_NOT_FOUND`, `RENDER_PDF_INPUT_DATA_MISSING`, `RENDER_PDF_SOURCE_MISSING`

Messages and fixes: the full page.

Example, migration and notes: the full page.
