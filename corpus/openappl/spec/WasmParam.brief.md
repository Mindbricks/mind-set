# WasmParam (brief)

**Level:** `subsection` · **Family:** [ServiceLibrary](../ontology/families.md#servicelibrary) (domain `Service`)

Full page: [WasmParam.md](./WasmParam.md) · Ontology: [WasmParam in Part 1](../ontology/WasmParam.md)

A single parameter of a `WasmExport`.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | Parameter name, used in the generated host wrapper signature. |
| `type` | `WasmValueType` | yes |  | `i32`, `i64`, `f32`, `f64`, `string`, `buffer`, `void` | The parameter's Wasm value type — a numeric value type (`i32`/`i64`/`f32`/`f64`), a UTF-8 `string`, or a `buffer` (raw/numeric bytes). `string`/`buffer` |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
