# AuthHttpSettings (brief)

**Level:** `section` · **Family:** [AuthBasics](../ontology/families.md#authbasics) (domain `ProjectAuthentication`)

Full page: [AuthHttpSettings.md](./AuthHttpSettings.md) · Ontology: [AuthHttpSettings in Part 1](../ontology/AuthHttpSettings.md)

Defines the HTTP configuration of the auth service.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `httpPort` | `Integer` | no | `3011` |  | The port number that the auth service will use to listen for HTTP traffic. |
| `routerSuffix` | `String` | no |  |  | Retained deployment-path setting. |

## Constraints

`INVALID_URL_PATH`

Messages and fixes: the full page.
