# RemoteSession (brief)

**Level:** `unclassified` · **Family:** [Standalone patterns](../ontology/families.md#standalone-patterns)

Full page: [RemoteSession.md](./RemoteSession.md) · Ontology: [RemoteSession in Part 1](../ontology/RemoteSession.md)

Not available: AuthBasics carries this type only as a disabled slot, so no blueprint can enable it and nothing is generated from it.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `useRemoteSession` | `Boolean` | yes |  |  | Indicates whether remote session retrieval is enabled. |
| `configuration` | [`RemoteSessionConfig`](./RemoteSessionConfig.brief.md) | no |  |  | The configuration object for remote session retrieval. |

## Constraints

`REQUIRED_FIELD_MISSING`

Messages and fixes: the full page.
