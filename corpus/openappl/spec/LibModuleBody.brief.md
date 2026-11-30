# LibModuleBody (brief)

**Level:** `subsection` · **Family:** [ServiceLibrary](../ontology/families.md#servicelibrary) (domain `Service`)

Full page: [LibModuleBody.md](./LibModuleBody.md) · Ontology: [LibModuleBody in Part 1](../ontology/LibModuleBody.md)

Multi-language body of a `LibModule` — one optional body per language/format key.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `js` | `Text` | no |  |  | JavaScript body (nodejs reference; CommonJS `module.exports`). |
| `ts` | `Text` | no |  |  | TypeScript body (nodejs reference, preferred over `js` for nodejs services). |
| `csharp` | `Text` | no |  |  | C# body for dotnet services. |
| `python` | `Text` | no |  |  | Python body for python services. |
| `rust` | `Text` | no |  |  | Rust body for rust services. |
| `go` | `Text` | no |  |  | Go body for golang services. |
| `php` | `Text` | no |  |  | PHP body for php services. |
| `java` | `Text` | no |  |  | Java body for java services. |
| `html` | `Text` | no |  |  | HTML asset body (language-agnostic). |
| `txt` | `Text` | no |  |  | Plain-text asset body (language-agnostic). |
| `svg` | `Text` | no |  |  | SVG asset body (language-agnostic). |
| `ejs` | `Text` | no |  |  | EJS template body (language-agnostic). |
| `json` | `Text` | no |  |  | JSON asset body (language-agnostic). |

## Constraints

No rule beyond the property types is attributed to this pattern.
