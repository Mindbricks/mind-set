# HTTPRequestParameters (brief)

**Level:** `subsection` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [HTTPRequestParameters.md](./HTTPRequestParameters.md) · Ontology: [HTTPRequestParameters in Part 1](../ontology/HTTPRequestParameters.md)

Defines the parameters to be sent with an HTTP request.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `httpRequestBody` | [`WireKeyMapItem`](./WireKeyMapItem.brief.md)[] | no |  |  | Key-value pairs to include in the body of the request. |
| `httpRequestQuery` | [`WireKeyMapItem`](./WireKeyMapItem.brief.md)[] | no |  |  | Key-value pairs to include as query string parameters. |
| `httpRequestHeaders` | [`WireTokenMapItem`](./WireTokenMapItem.brief.md)[] | no |  |  | Custom headers to include in the request. |
| `httpRequestCookies` | [`WireTokenMapItem`](./WireTokenMapItem.brief.md)[] | no |  |  | Cookies to be attached to the request. |

## Constraints

`DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
