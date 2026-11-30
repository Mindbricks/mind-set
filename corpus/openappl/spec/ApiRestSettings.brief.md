# ApiRestSettings (brief)

**Level:** `section` · **Family:** [BusinessApiControllers](../ontology/families.md#businessapicontrollers) (domain `BusinessApi`)

Full page: [ApiRestSettings.md](./ApiRestSettings.md) · Ontology: [ApiRestSettings in Part 1](../ontology/ApiRestSettings.md)

Defines the REST controller configuration for a Business API.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `hasRestController` | `Boolean` | no | `true` |  | Controls whether the Business API is exposed as a REST endpoint. |
| `routePath` | `String` | no | `"$default"` |  | Custom REST path override. |
| `forcePOSTMethod` | `Boolean` | no | `false` |  | The http method will be set according to the crud type, use this setting if you want to force the HttpMethod to POST. |
| `acknowledgedShadowedFilterParams` | `String`[] | no |  |  | Per-API acknowledgment for the `FILTER_PARAM_SHADOWED_BY_ROUTE` warning. `isFilterParameter` is a PROPERTY-level flag, so a dual-use property — a route `:param` |

## Constraints

`REST_ROUTE_PATH_MISSING_LEADING_SLASH`

Messages and fixes: the full page.
