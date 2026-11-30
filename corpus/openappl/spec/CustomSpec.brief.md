# CustomSpec (brief)

**Level:** `subsection` · **Family:** [ComputeJob](../ontology/families.md#computejob) (domain `Service`)

Full page: [CustomSpec.md](./CustomSpec.md) · Ontology: [CustomSpec in Part 1](../ontology/CustomSpec.md)

Type-specific spec for `custom` ComputeJobs — the bring-your-own-code escape hatch (docs/ADR-calculation-layer.md §12).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `language` | `ServiceLanguage` | no |  | `nodejs`, `python`, `java`, `dotnet`, `golang`, `rust` | Host language of the supplied code: must be `rust` or `python` (ServiceLanguage), and must match the host service — the §7 host guard applies (a `custom` job |
| `computeSourceType` | `String` | no |  |  | Where the code comes from: `inline` (code in `body`) \| `bucket` \| `url` \| `git`. |
| `source` | [`KernelSource`](./KernelSource.brief.md) | no |  |  | Fetchable reference to the uploaded source module when `computeSourceType` is `bucket\|url\|git` (a `KernelSource` — origin/ref/dest/sha256/extract). |
| `body` | `Text` | no |  |  | Inline author-supplied native source (Rust/Python) when `computeSourceType` is `inline`. |
| `entrypoint` | `String` | no |  |  | Name of the function the generated worker calls with the marshaled inputs (e.g. `run`, `compute`). |
| `dependencies` | `String`[] | no |  |  | Extra crates / pip packages the user's code needs, wired into the generated `Cargo.toml` / `pyproject.toml`. |
| `params` | [`KernelParam`](./KernelParam.brief.md)[] | no |  |  | Ordered list of typed input parameters crossing the job boundary. |
| `returns` | `String` | no |  |  | The value type `entrypoint` produces (a KernelValueType flat value type, e.g. `f64[]`). |

## Constraints

`INVALID_ENUM_VALUE`, `DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
