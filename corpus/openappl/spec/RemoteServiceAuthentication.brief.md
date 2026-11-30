# RemoteServiceAuthentication (brief)

**Level:** `unclassified` · **Family:** [Standalone patterns](../ontology/families.md#standalone-patterns)

Full page: [RemoteServiceAuthentication.md](./RemoteServiceAuthentication.md) · Ontology: [RemoteServiceAuthentication in Part 1](../ontology/RemoteServiceAuthentication.md)

Not available: AuthBasics carries this type only as a disabled slot, so no blueprint can enable it and nothing is generated from it.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `isRemoteServiceAuthenticationActive` | `Boolean` | yes |  |  | Declared remote-authentication activation switch, default false. |
| `configuration` | [`RemoteServiceAuthenticationConfig`](./RemoteServiceAuthenticationConfig.brief.md) | no |  |  | The configuration object for remote service authentication. |

## Constraints

`REQUIRED_FIELD_MISSING`

Messages and fixes: the full page.
