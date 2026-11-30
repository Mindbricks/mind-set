# KernelParam (brief)

**Level:** `subsection` · **Family:** [ServiceLibrary](../ontology/families.md#servicelibrary) (domain `Service`)

Full page: [KernelParam.md](./KernelParam.md) · Ontology: [KernelParam in Part 1](../ontology/KernelParam.md)

A single parameter of a `NativeKernel`.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | Parameter name, used both in the generated C signature and inside `shimBody`. |
| `type` | `KernelValueType` | yes |  | 11 values, see [KernelValueType](./KernelParam.md#kernelvaluetype) | The parameter's value type — a scalar (`f64`/`f32`/`i64`/`i32`/`bool`), a UTF-8 `string`, raw `bytes`, or a numeric buffer (`f64[]`/`f32[]`/`i64[]`/`i32[]`). |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
