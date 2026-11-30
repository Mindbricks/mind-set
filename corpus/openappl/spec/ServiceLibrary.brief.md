# ServiceLibrary (brief)

**Level:** `chapter` · **Family:** [ServiceLibrary](../ontology/families.md#servicelibrary) (domain `Service`)

Full page: [ServiceLibrary.md](./ServiceLibrary.md) · Ontology: [ServiceLibrary in Part 1](../ontology/ServiceLibrary.md)

Defines a custom service library for your OpenAPPL service.

### Runtime helpers callable from your code

| Helper | How your code reaches it | What it does | Languages |
| --- | --- | --- | --- |
| `LIB` | global `LIB` in every code slot | The service library registry: `LIB.<moduleName>(...)` calls a `library.functions[]` module of this | nodejs, java, dotnet, python |

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `functions` | [`LibModule`](./LibModule.brief.md)[] | no |  |  | List of reusable library functions available in the service. |
| `nativeKernels` | [`NativeKernel`](./NativeKernel.brief.md)[] | no |  |  | List of native (C++/C) compute kernels exposed to the service as library functions. |
| `wasmModules` | [`WasmModule`](./WasmModule.brief.md)[] | no |  |  | Portable WebAssembly modules exposed to the service as library functions. |
| `calculations` | [`Calculation`](./Calculation.brief.md)[] | no |  |  | List of curated compute primitives (the Tier-1 `Calculation` substrate of docs/ADR-calculation-layer.md §1/§5). |
| `edgeFunctions` | [`LibModule`](./LibModule.brief.md)[] | no |  |  | Functions invoked by edge controllers, enabling fully custom handling of requests. |
| `templates` | [`LibModule`](./LibModule.brief.md)[] | no |  |  | Templates used within the service to render dynamic content such as emails, documents, or downloads. |
| `assets` | [`LibModule`](./LibModule.brief.md)[] | no |  |  | Static text or image-based files (e.g., credentials, configs, illustrations) used by the business logic. |
| `public` | [`LibModule`](./LibModule.brief.md)[] | no |  |  | Public files exposed via a static URL, accessible directly by frontend or client-side apps. |
| `pdfTemplates` | [`PdfTemplate`](./PdfTemplate.brief.md)[] | no |  |  | PDF templates used by RenderPdfAction. |
| `hooks` | [`ServiceHook`](./ServiceHook.brief.md)[] | no |  |  | Service lifecycle hooks: run a declared library function automatically when the service starts (trigger `startup`) or gracefully stops (trigger `shutdown`). |

## Constraints

`DUPLICATE_ASSET_NAME`, `EMPTY_MODULE_BODY`, `HOOK_MODULE_NOT_FOUND`, `LIB_DBLAYER_ACCESSOR_UNDEFINED`, `LIB_DBLAYER_FIELD_UNKNOWN`, `LIB_STUB_REFERENCED`, `NO_EXPORT`, `PARSE_ERROR`

Messages and fixes: the full page.
