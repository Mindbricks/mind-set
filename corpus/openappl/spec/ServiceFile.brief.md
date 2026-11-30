# ServiceFile (brief)

**Level:** `subsection` · **Family:** [ServiceFiles](../ontology/families.md#servicefiles) (domain `Service`)

Full page: [ServiceFile.md](./ServiceFile.md) · Ontology: [ServiceFile in Part 1](../ontology/ServiceFile.md)

One design-time service file: `{path, visibility, contentType, size, sha256}`.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `path` | `String` | yes |  |  | Relative POSIX path of the file, also its URL tail and its place under `service-files/<visibility>/` in the repo, e.g. `legal/terms-v3.md`. |
| `visibility` | `ServiceFileVisibility` | no | `"private"` | `public`, `private` | `public` serves the file at `GET <serviceBaseUrl>/service-files/<path>` (nodejs, dotnet and java services); `private` (the default) only puts it in the repo |
| `contentType` | `String` | yes |  |  | MIME type of the file, `type/subtype` with optional parameters (e.g. `text/markdown; charset=utf-8`), sent as the Content-Type of the public route |
| `size` | `Integer` | yes |  |  | Size of the file in bytes: an integer of at least 0 and at most 10 MB, 10485760 (SERVICE_FILE_INVALID_SIZE, SERVICE_FILE_TOO_LARGE). |
| `sha256` | `String` | yes |  |  | sha256 of the bytes, 64 lowercase hex characters (SERVICE_FILE_INVALID_SHA256). |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`

Messages and fixes: the full page.
