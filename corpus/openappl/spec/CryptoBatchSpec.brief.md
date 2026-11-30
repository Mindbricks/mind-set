# CryptoBatchSpec (brief)

**Level:** `subsection` · **Family:** [ComputeJob](../ontology/families.md#computejob) (domain `Service`)

Full page: [CryptoBatchSpec.md](./CryptoBatchSpec.md) · Ontology: [CryptoBatchSpec in Part 1](../ontology/CryptoBatchSpec.md)

Schema-only v1 specification for crypto-batch ComputeJobs, including proposed bulk hashing, verification and archive presets.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `op` | `String` | no |  |  | The crypto operation: `hash\|sign\|verify\|encrypt-archive`. |
| `algorithm` | `String` | no |  |  | The algorithm (e.g. `sha256`, `blake3`, `ed25519`, `argon2`). |
| `keyRef` | `String` | no |  |  | Declared key-store key identifier, not key material. |
| `kmsRef` | `String` | no |  |  | Declared cloud KMS key identifier/ARN. |
| `batching` | `String` | no |  |  | Declared file/record batching configuration as a String. |
| `auditLog` | `Boolean` | no |  |  | Whether an audit log of every operation is recorded. |
| `verificationReport` | `Boolean` | no |  |  | Declared request for per-item verification results, default false. |

## Constraints

No rule beyond the property types is attributed to this pattern.
