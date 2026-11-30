# GrpcClientMetadataItem (brief)

**Level:** `section` · **Family:** [ForeignPermissionProvider](../ontology/families.md#foreignpermissionprovider) (domain `ProjectAuthentication`)

Full page: [GrpcClientMetadataItem.md](./GrpcClientMetadataItem.md) · Ontology: [GrpcClientMetadataItem in Part 1](../ontology/GrpcClientMetadataItem.md)

A single STATIC gRPC metadata header sent on every call to a foreign gRPC server (see GrpcClientConfig.metadata).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | The metadata header name, preserved VERBATIM (NOT codeName-normalized — header names are dash-case by convention, e.g. `authorization` or `x-api-key`; gRPC |
| `value` | `String` | yes |  |  | The static header value, either a literal (e.g. `Bearer abc123`) or a `$ENV:VAR` reference (e.g. `$ENV:PAYMENT_GRPC_TOKEN`) resolved from the environment at |

## Constraints

`REQUIRED_FIELD_MISSING`

Messages and fixes: the full page.
