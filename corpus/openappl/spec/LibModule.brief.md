# LibModule (brief)

**Level:** `section` · **Family:** [ServiceLibrary](../ontology/families.md#servicelibrary) (domain `Service`)

Full page: [LibModule.md](./LibModule.md) · Ontology: [LibModule in Part 1](../ontology/LibModule.md)

Defines a module file in the service library.

### Runtime helpers callable from your code

| Helper | How your code reaches it | What it does | Languages |
| --- | --- | --- | --- |
| `LIB` | global `LIB` in every code slot | The service library registry: `LIB.<moduleName>(...)` calls a `library.functions[]` module of this | nodejs, java, dotnet, python |
| `API` | global `API` in every code slot | The internal-call registry: `API.<apiName>(params)` runs a business API of this service in process | nodejs, java, dotnet, python |
| `ServicePublisher` | `const { ServicePublisher } = require("common")` | Publish a Kafka event from your code: `new ServicePublisher(topic, data, session, requestId)` then | nodejs |

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `moduleName` | `String` | yes |  |  | The name of the module. |
| `moduleBody` | [`LibModuleBody`](./LibModuleBody.brief.md) | yes |  |  | The content of the module, as a `LibModuleBody` — one body per language/format. |
| `publishes` | `String`[] | no |  |  | Kafka topics this code module publishes, declared so the project's producer census counts them as produced. |

## Constraints

`REQUIRED_FIELD_MISSING`, `DECLARED_PUBLISH_ON_NON_CODE_MODULE`, `DOTNET_LIB_INVOKE_METADATA_INVALID`, `DOTNET_LIB_INVOKE_METADATA_MISSING`, `LIB_EXPORT_CONTRACT`, `LIB_UNNAMESPACED_ELASTIC_INDEX`

Messages and fixes: the full page.
