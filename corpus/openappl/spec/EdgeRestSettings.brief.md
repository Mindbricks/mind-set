# EdgeRestSettings (brief)

**Level:** `section` · **Family:** [EdgeController](../ontology/families.md#edgecontroller) (domain `Service`)

Full page: [EdgeRestSettings.md](./EdgeRestSettings.md) · Ontology: [EdgeRestSettings in Part 1](../ontology/EdgeRestSettings.md)

Defines the public REST endpoint for the edge controller.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `restEnabled` | `Boolean` | no | `true` |  | Set to true if you want your edge function to be called through its own REST API. |
| `path` | `String` | no |  |  | The URL path for this controller, RELATIVE to the service's edge mount prefix ('/edge' by default, overridable per deployment with the EDGE_MOUNT_PATH |
| `method` | `HTTPRequestMethods` | no | `"GET"` | `GET`, `POST`, `PUT`, `PATCH`, `DELETE` | The HTTP method that will trigger the edge controller. |

## Constraints

`INVALID_ENUM_VALUE`

Messages and fixes: the full page.
