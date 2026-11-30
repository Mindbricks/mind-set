# ServiceFiles (brief)

**Level:** `chapter` · **Family:** [ServiceFiles](../ontology/families.md#servicefiles) (domain `Service`)

Full page: [ServiceFiles.md](./ServiceFiles.md) · Ontology: [ServiceFiles in Part 1](../ontology/ServiceFiles.md)

The service's design-time static files (`service.serviceFiles`): a chapter holding one `manifest` section that lists every file the service carries.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `manifest` | [`ServiceFileManifest`](./ServiceFileManifest.brief.md) | yes |  |  | The file list (ServiceFileManifest): one `files` entry per file the service carries. |

## Constraints

`REQUIRED_FIELD_MISSING`

Messages and fixes: the full page.
