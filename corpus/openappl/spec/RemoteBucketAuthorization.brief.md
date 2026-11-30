# RemoteBucketAuthorization (brief)

**Level:** `section` · **Family:** [RemoteBucket](../ontology/families.md#remotebucket) (domain `Service`)

Full page: [RemoteBucketAuthorization.md](./RemoteBucketAuthorization.md) · Ontology: [RemoteBucketAuthorization in Part 1](../ontology/RemoteBucketAuthorization.md)

Authorization settings for read and write access to the remote bucket.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `readAccess` | `RemoteBucketAccessLevel` | no | `"private"` | `public`, `private`, `authenticated`, `roles` | Controls who can download files from this bucket. 'public' = anyone, no session required, 'private' = only the file owner and admins, 'authenticated' = any |
| `writeAccess` | `RemoteBucketWriteLevel` | no | `"authenticated"` | `authenticated`, `adminOnly`, `roles` | Controls who can UPLOAD files to this bucket, and nothing else. 'authenticated' = any authenticated user, 'adminOnly' = only admin roles, 'roles' = only holders |
| `deleteAccess` | `RemoteBucketDeleteLevel` | no | `"owner"` | `owner`, `adminOnly`, `authenticated` | Controls who can DELETE files from this bucket — a separate decision from writeAccess, which governs upload only. 'owner' (the DEFAULT) = only the account |
| `enableKeyAccess` | `Boolean` | no | `false` |  | When true, any holder of a file's 12-character access key can download that file with NO session, on every bucket kind: DbBucket serves GET |
| `readAbsoluteRoles` | `String`[] | no |  |  | Roles that bypass all read authorization checks. |
| `readCheckRoles` | `String`[] | no |  |  | Roles required for read access when readAccess is 'roles': the user must hold at least one of them to download. |
| `writeAbsoluteRoles` | `String`[] | no |  |  | Roles that bypass all write authorization checks. |
| `writeCheckRoles` | `String`[] | no |  |  | Roles required for write access when writeAccess is 'roles': the user must hold at least one of them to upload. |
| `readAuthScript` | [`MScript`](./MScript.brief.md) | no |  |  | Custom MScript expression for read authorization; must return true to allow the download. |
| `writeAuthScript` | [`MScript`](./MScript.brief.md) | no |  |  | Custom MScript expression for write authorization; must return true to allow the upload. |

## Constraints

`INVALID_ENUM_VALUE`

Messages and fixes: the full page.
