# HTTPRequest (brief)

**Level:** `subsection` · **Family:** [BusinessApiActionStore](../ontology/families.md#businessapiactionstore) (domain `BusinessApi`)

Full page: [HTTPRequest.md](./HTTPRequest.md) · Ontology: [HTTPRequest in Part 1](../ontology/HTTPRequest.md)

Defines a reusable HTTP request configuration to interact with a remote service and retrieve a JSON response.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `httpRequestUrl` | `String` | yes |  |  | The full URL of the remote service endpoint, as a static literal: it is not MScript and is never evaluated. |
| `httpRequestMethod` | `HTTPRequestMethods` | yes |  | `GET`, `POST`, `PUT`, `PATCH`, `DELETE` | The HTTP method to use when making the request. |
| `tokenLocation` | `RequestLocations` | no | `"bearer"` | `bearer`, `cookie`, `header`, `query`, `body`, `urlpath`, `session`, `request` | The section of the request where the authentication token should be placed (e.g., header, cookie). |
| `tokenName` | `String` | no |  |  | The name or key under which the token will be sent in the specified location. |
| `tokenValue` | `String` | no |  |  | The token value to be sent, if static. |
| `httpRequestParameters` | [`HTTPRequestParameters`](./HTTPRequestParameters.brief.md) | no |  |  | The parameters to send with the request, including body, query string, headers, and cookies. |
| `cacheResponse` | `Boolean` | no | `false` |  | Reserved request-cache intent. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_URL`, `INVALID_NO_SPACE`, `INVALID_HTTP_REQUEST_URL`

Messages and fixes: the full page.
