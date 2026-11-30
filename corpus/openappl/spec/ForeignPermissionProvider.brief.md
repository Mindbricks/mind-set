# ForeignPermissionProvider (brief)

**Level:** `chapter` · **Family:** [ForeignPermissionProvider](../ontology/families.md#foreignpermissionprovider) (domain `ProjectAuthentication`)

Full page: [ForeignPermissionProvider.md](./ForeignPermissionProvider.md) · Ontology: [ForeignPermissionProvider in Part 1](../ontology/ForeignPermissionProvider.md)

Project-wide foreign permission server configuration (one foreign server, one transport).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `providerBasics` | [`ForeignPermissionProviderBasics`](./ForeignPermissionProviderBasics.brief.md) | yes |  |  | Transport and decision policy of the foreign permission server: the grpc/rest transport selector, the endpoint, the proto/method binding (grpc) or path/method |
| `tls` | [`GrpcClientTls`](./GrpcClientTls.brief.md) | no |  |  | [grpc only] Optional transport security. |
| `headers` | [`GrpcClientMetadataItem`](./GrpcClientMetadataItem.brief.md)[] | no |  |  | [rest only] STATIC auth headers sent on every call to the permission server (e.g. an API key the server requires). |
| `sessionBindings` | [`ForeignPermissionSessionBinding`](./ForeignPermissionSessionBinding.brief.md)[] | no |  |  | Session field → request param bindings, applied to BOTH transports. |

## Constraints

`REQUIRED_FIELD_MISSING`, `DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.

Example, migration and notes: the full page.
