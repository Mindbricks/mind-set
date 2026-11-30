# KernelSource (brief)

**Level:** `subsection` · **Family:** [ServiceLibrary](../ontology/families.md#servicelibrary) (domain `Service`)

Full page: [KernelSource.md](./KernelSource.md) · Ontology: [KernelSource in Part 1](../ontology/KernelSource.md)

A fetchable reference to one source file (or archive) of the existing native library a `NativeKernel` wraps.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `origin` | `KernelSourceOrigin` | yes |  | `bucket`, `url`, `git`, `inline` | Where the source is fetched from. `bucket` (preferred) resolves `ref` as a key in the project's platform bucket — the file/tarball the user or AI agent |
| `ref` | `Text` | yes |  |  | The locator, interpreted per `origin`: a bucket object key, an HTTPS URL, a git remote (optionally `#ref` for a tag/commit), or — when `origin` is `inline` |
| `dest` | `String` | yes |  |  | Relative path under the generated service's `native/` folder where the fetched content is written (e.g. `existing_shipping.hpp`, or a directory like `vendor/` |
| `sha256` | `String` | no |  |  | Hex SHA-256 of the fetched bytes. |
| `extract` | `Boolean` | no | `false` |  | When true, `ref` points to an archive (`.tar.gz`/`.tgz`/`.zip`) that codegen extracts into `dest`. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`

Messages and fixes: the full page.
