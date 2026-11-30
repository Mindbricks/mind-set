# ServiceHook (brief)

**Level:** `section` · **Family:** [ServiceLibrary](../ontology/families.md#servicelibrary) (domain `Service`)

Full page: [ServiceHook.md](./ServiceHook.md) · Ontology: [ServiceHook in Part 1](../ontology/ServiceHook.md)

One lifecycle hook of the service library: runs the referenced library function (a `functions[]` entry of the SAME service) automatically when the service starts or gracefully stops.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `String` | yes |  |  | Unique name of this hook within the library's `hooks` list. |
| `trigger` | `ServiceHookTrigger` | yes |  | `startup`, `shutdown` | When the hook fires. `startup`: awaited by the generated bootstrap on every boot, after the database, migrations, seed data and kafka wiring are up and before |
| `moduleName` | `String` | yes |  |  | The `moduleName` of a `functions[]` entry of THIS service's library. |
| `description` | `Text` | no |  |  | Human-readable explanation of what this hook does. |

## Constraints

`REQUIRED_FIELD_MISSING`, `INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`

Messages and fixes: the full page.
