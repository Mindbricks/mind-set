# JobStreamBasics (brief)

**Level:** `section` · **Family:** [JobStream](../ontology/families.md#jobstream) (domain `Service`)

Full page: [JobStreamBasics.md](./JobStreamBasics.md) · Ontology: [JobStreamBasics in Part 1](../ontology/JobStreamBasics.md)

Defines a job stream's identity, work topic, partition key and enqueue input schema.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | Unique job-stream identifier within the service. |
| `codeName` | `String` | no |  |  | Optional machine code name override. |
| `description` | `Text` | no |  |  | Optional human-readable description of what business job this stream runs. |
| `jobTopic` | `String` | no |  |  | The Kafka topic the enqueue edge produces onto and the worker controller consumes (the work queue). |
| `partitionKey` | `String` | no |  |  | Optional name of an inputSchema field used as the Kafka partition key for worker consumer-group parallelism (so all messages for one entity process in order |
| `inputSchema` | [`JobStreamInputField`](./JobStreamInputField.brief.md)[] | no |  |  | The input fields the enqueue edge accepts (JobStreamInputField[]). |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_CODE_NAME_FORMAT`, `DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.
