# VisitContextField (brief)

**Level:** `subsection` · **Family:** [BusinessApiBasics](../ontology/families.md#businessapibasics) (domain `BusinessApi`)

Full page: [VisitContextField.md](./VisitContextField.md) · Ontology: [VisitContextField in Part 1](../ontology/VisitContextField.md)

One analytic dimension captured on a visit history row (visits ADR section 2.3): its name in the row's `context` JSON, and the MScript that computes it at visit time.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | The key of this dimension in the history row's `context` JSON, e.g. `category`, `campaign`, `device`. |
| `from` | [`MScript`](./MScript.brief.md) | yes |  |  | MScript evaluated at visit time over the api context (the request and the fetched object), e.g. `this.product.categoryId`. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
