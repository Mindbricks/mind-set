# NativeKernel (brief)

**Level:** `section` · **Family:** [ServiceLibrary](../ontology/families.md#servicelibrary) (domain `Service`)

Full page: [NativeKernel.md](./NativeKernel.md) · Ontology: [NativeKernel in Part 1](../ontology/NativeKernel.md)

Defines a native compute kernel exposed to the service as a library function.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | The kernel name. |
| `lang` | `KernelLang` | no | `"cpp"` | `cpp`, `c` | Source language of the kernel shim. `cpp` for an `extern "C"`-wrapped C++ library (the common case), `c` for a plain C library that already exposes a C ABI. |
| `params` | [`KernelParam`](./KernelParam.brief.md)[] | no |  |  | Ordered list of kernel parameters. |
| `returns` | `KernelValueType` | yes |  | 11 values, see [KernelValueType](./NativeKernel.md#kernelvaluetype) | The value type the kernel produces. |
| `includes` | `String`[] | no |  |  | Headers of the existing native library that the shim `#include`s (e.g. `existing_shipping.hpp`, `opencv2/core.hpp`). |
| `links` | `String`[] | no |  |  | Linker names of the existing native library/libraries to link against (e.g. `shipping`, `blas`, `fftw3`). |
| `sources` | [`KernelSource`](./KernelSource.brief.md)[] | no |  |  | Fetchable references to the existing library's own source files when it is NOT available via a package manager (a small or proprietary lib). |
| `hostBindings` | `KernelHostBinding`[] | no |  | `rust`, `nodejs`, `golang`, `java`, `dotnet`, `python` | Which host-language bindings to emit for this kernel. |
| `async` | `Boolean` | no | `true` |  | When true (default), the kernel call is dispatched off the request thread — libuv threadpool via napi `AsyncWorker` on Node, `spawn_blocking` on Rust/Tokio — so |
| `shimBody` | `Text` | yes |  |  | The body of the generated `extern "C"` shim function — the bridge between the C ABI signature (derived from `params`/`returns`) and the existing library. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`, `DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
