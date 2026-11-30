# RemoteServiceAuthenticationConfig (brief)

**Level:** `unclassified` · **Family:** [Standalone patterns](../ontology/families.md#standalone-patterns)

Full page: [RemoteServiceAuthenticationConfig.md](./RemoteServiceAuthenticationConfig.md) · Ontology: [RemoteServiceAuthenticationConfig in Part 1](../ontology/RemoteServiceAuthenticationConfig.md)

Not available: reachable only through the disabled RemoteServiceAuthentication slot of AuthBasics, so nothing is generated from it.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `remoteServiceRequest` | [`HTTPRequest`](./HTTPRequest.brief.md) | yes |  |  | Declared request for a remote authentication service. |
| `sessionIdPathInToken` | `String` | no | `"sessionId"` |  | Declared path to a session identifier in authentication-token data, schema default sessionId. |
| `sessionReadLocation` | `SessionReadLocation` | no | `"readFromRemoteService"` | `readFromSessionStore`, `tokenIsSession`, `readFromRemoteService` | Defines where the session data should be fetched from after extracting the session ID. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_DOT_PATH`

Messages and fixes: the full page.
