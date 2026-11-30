# WasmModule (brief)

**Level:** `section` · **Family:** [ServiceLibrary](../ontology/families.md#servicelibrary) (domain `Service`)

Full page: [WasmModule.md](./WasmModule.md) · Ontology: [WasmModule in Part 1](../ontology/WasmModule.md)

Defines a portable WebAssembly module exposed to the service as library functions.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | The module id. |
| `source` | [`WasmSource`](./WasmSource.brief.md) | yes |  |  | Fetchable reference to the portable `.wasm` binary (or a `.wat` text the toolchain compiles to `.wasm` at codegen time when `wat2wasm` is available). |
| `exports` | [`WasmExport`](./WasmExport.brief.md)[] | no |  |  | The exported Wasm functions to expose as library functions. |
| `wasi` | `Boolean` | no | `false` |  | Whether the module needs WASI (WebAssembly System Interface) imports satisfied at instantiation. |
| `memoryLimitPages` | `Integer` | no |  |  | Optional hard cap on the module's linear-memory growth, in 64KiB Wasm pages. |
| `fuelLimit` | `Integer` | no |  |  | Optional execution-budget cap (instructions / 'fuel') for a single call, for runtimes that support metered execution (wasmtime). |
| `timeoutMs` | `Integer` | no |  |  | Optional wall-clock timeout (milliseconds) for a single export call. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`, `DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
