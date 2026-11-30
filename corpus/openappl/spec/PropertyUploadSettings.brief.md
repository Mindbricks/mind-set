# PropertyUploadSettings (brief)

**Level:** `section` · **Family:** [DataProperty](../ontology/families.md#dataproperty) (domain `DataObject`)

Full page: [PropertyUploadSettings.md](./PropertyUploadSettings.md) · Ontology: [PropertyUploadSettings in Part 1](../ontology/PropertyUploadSettings.md)

Where the through-server upload of a RemoteBucket / NativeBucket takes a `{name}RemoteFile` twin column from.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `fromUploadField` | `Boolean` | no | `false` |  | When true, the upload route reads the multipart text field named exactly like this column and writes its value into the twin row it creates, so a client |

## Constraints

No rule beyond the property types is attributed to this pattern.
