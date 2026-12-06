# BusinessApiParameter (brief)

**Level:** `section` · **Family:** [BusinessApiParameters](../ontology/families.md#businessapiparameters) (domain `BusinessApi`)

Full page: [BusinessApiParameter.md](./BusinessApiParameter.md) · Ontology: [BusinessApiParameter in Part 1](../ontology/BusinessApiParameter.md)

Defines a customizable input parameter for a Business API.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | The name of the parameter in the API context. |
| `type` | `DataTypes` | yes |  | 16 values, see [DataTypes](./BusinessApiParameter.md#datatypes) | The expected data type of the parameter, selected from the standard `DataTypes` enum (e.g., String, Number, Boolean). |
| `required` | `Boolean` | yes |  |  | Indicates whether the parameter must be present in the incoming request. |
| `isArray` | `Boolean` | no | `false` |  | Set to `true` when the parameter accepts an array of values (e.g. `String[]`, `ID[]`, `Integer[]`). |
| `enumOptions` | `String`[] | no |  |  | When `type === 'Enum'`, the ordered list of string values the parameter accepts. |
| `defaultValue` | [`MScript`](./MScript.brief.md) | no |  |  | Optional fallback used when the request omits this parameter — an MScript expression evaluated at request time and spliced into the generated handler |
| `httpLocation` | `RequestLocations` | yes |  | `bearer`, `cookie`, `header`, `query`, `body`, `urlpath`, `session`, `request` | The section of the HTTP request to extract the parameter from (e.g., `body`, `query`, `session`). |
| `dataPath` | `String` | no |  |  | OPTIONAL - when omitted (or null) the parameter's own name is the path, which is what every read site already computes (`dataPath ?? name` |
| `transform` | [`MScript`](./MScript.brief.md) | no |  |  | An optional MScript expression to post-process the raw input before validation. |
| `hidden` | `Boolean` | no | `false` |  | Make a parameter hidden to hide it in Swagger, Mcp or other API automation tools. |
| `contractOnly` | `Boolean` | no | `false` |  | If `true`, the parameter is a CONTRACT-SURFACE declaration that the API intentionally does not consume: it is validated, typed and documented (REST doc |
| `description` | `Text` | no |  |  | Human-readable explanation of the parameter’s purpose. |
| `dataExample` | `Text` | no |  |  | Caller example text for documentation, test planning and frontend forms. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`, `API_COOKIE_PARAMETER_CREDENTIAL`, `API_HEADER_PARAMETER_RESERVED`, `MCP_RESERVED_PARAMETER_NAME`

Messages and fixes: the full page.
