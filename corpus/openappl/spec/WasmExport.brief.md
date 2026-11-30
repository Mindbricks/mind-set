# WasmExport (brief)

**Level:** `subsection` · **Family:** [ServiceLibrary](../ontology/families.md#servicelibrary) (domain `Service`)

Full page: [WasmExport.md](./WasmExport.md) · Ontology: [WasmExport in Part 1](../ontology/WasmExport.md)

One exported function of a `WasmModule`, surfaced to the service library as `LIB.<name>(...)`.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | The exported Wasm function name. |
| `params` | [`WasmParam`](./WasmParam.brief.md)[] | no |  |  | Ordered list of the export's parameters. |
| `returns` | `WasmValueType` | no | `"i32"` | `i32`, `i64`, `f32`, `f64`, `string`, `buffer`, `void` | The Wasm value type the export produces (`i32`/`i64`/`f32`/`f64`, or host-marshalled `string`/`buffer`/`void`). |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`, `DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
