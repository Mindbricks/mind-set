# RemoteSessionConfig (brief)

**Level:** `unclassified` · **Family:** [Standalone patterns](../ontology/families.md#standalone-patterns)

Full page: [RemoteSessionConfig.md](./RemoteSessionConfig.md) · Ontology: [RemoteSessionConfig in Part 1](../ontology/RemoteSessionConfig.md)

Not available: reachable only through the disabled RemoteSession slot of AuthBasics, so nothing is generated from it.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `sessionPath` | `String` | no | `"session"` |  | Declared path to session data in a remote response. |
| `sessionIdPath` | `String` | no | `"sessionId"` |  | Declared path to a session identifier in remote session data, schema default sessionId. |
| `writeInStore` | `Boolean` | no | `true` |  | Determines whether the retrieved session should be cached locally. |
| `sessionRequest` | [`HTTPRequest`](./HTTPRequest.brief.md) | yes |  |  | Declared request for remote session retrieval. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_DOT_PATH`

Messages and fixes: the full page.
