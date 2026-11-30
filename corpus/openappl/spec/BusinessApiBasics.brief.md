# BusinessApiBasics (brief)

**Level:** `chapter` · **Family:** [BusinessApiBasics](../ontology/families.md#businessapibasics) (domain `BusinessApi`)

Full page: [BusinessApiBasics.md](./BusinessApiBasics.md) · Ontology: [BusinessApiBasics in Part 1](../ontology/BusinessApiBasics.md)

Groups a BusinessApi's core API options and authentication settings.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `apiOptions` | [`ApiOptions`](./ApiOptions.brief.md) | yes |  |  | Defines the name,type, dataObject and description of the business api as well as its basic options |
| `authOptions` | [`ApiAuthOptions`](./ApiAuthOptions.brief.md) | no |  |  | Defines core authentication and authorization settings for a Business API. |

## Constraints

`REQUIRED_FIELD_MISSING`

Messages and fixes: the full page.
