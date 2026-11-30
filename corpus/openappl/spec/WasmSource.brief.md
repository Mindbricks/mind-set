# WasmSource (brief)

**Level:** `subsection` · **Family:** [ServiceLibrary](../ontology/families.md#servicelibrary) (domain `Service`)

Full page: [WasmSource.md](./WasmSource.md) · Ontology: [WasmSource in Part 1](../ontology/WasmSource.md)

A fetchable reference to the `.wasm` binary (or `.wat` text) a `WasmModule` runs.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `origin` | `WasmSourceOrigin` | yes |  | `bucket`, `url`, `git`, `inline` | Where the binary is fetched from. `bucket` (preferred) resolves `ref` as a key in the project's platform bucket — the file the user or AI agent uploaded; it |
| `ref` | `Text` | yes |  |  | The locator, interpreted per `origin`: a bucket object key, an HTTPS URL, a git remote (optionally `#ref`), or — when `origin` is `inline` — base64 `.wasm` |
| `dest` | `String` | yes |  |  | Relative path under the generated service's `wasm/` folder where the fetched binary is written (e.g. `imageOps.wasm`). |
| `sha256` | `String` | no |  |  | Hex SHA-256 of the fetched bytes. |
| `base64` | `Boolean` | no | `false` |  | When true (and `origin` is `inline`), `ref` is interpreted as base64-encoded bytes that codegen decodes before writing to `dest`. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`

Messages and fixes: the full page.
