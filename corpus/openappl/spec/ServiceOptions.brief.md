# ServiceOptions (brief)

**Level:** `section` · **Family:** [ServiceSettings](../ontology/families.md#servicesettings) (domain `Service`)

Full page: [ServiceOptions.md](./ServiceOptions.md) · Ontology: [ServiceOptions in Part 1](../ontology/ServiceOptions.md)

Defines a configuration class for the basic options of the service for authentication, http and data model

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `serviceAllowsUserToLogin` | `Boolean` | no | `false` |  | Keep this false unless you know what you are doing. |
| `httpPort` | `Integer` | no | `3000` |  | The port number that the service will use to listen for HTTP traffic. |
| `routerSuffix` | `String` | no |  |  | Retained deployment-path setting. |
| `dataModelName` | `String` | no | `"main"` |  | Retained data-model name/label. |
| `dbType` | `DbTypes` | no | `"postgresql"` | `postgresql`, `mongodb` | Specifies the type of database engine used for storing the service's data. |
| `postgresMajorVersion` | `Integer` | no |  |  | Optional declared PostgreSQL server major version. |
| `useSoftDelete` | `Boolean` | no | `true` |  | Indicates whether records are soft-deleted (i.e., marked inactive using an 'isActive' flag) instead of being physically removed from the database. |
| `wrapMScriptExecution` | `Boolean` | no | `true` |  | Default true retains framework runMScript runtime error tracing in generated Node.js MScript expressions. |
| `blockedM2MClients` | `String`[] | no |  |  | An array of service names that are blocked from accessing this service using machine-to-machine tokens. |
| `allowedM2MClients` | `String`[] | no |  |  | An array of service names that are allowed to access this service using machine-to-machine tokens. |
| `secureEvents` | `String`[] | no |  |  | Event ALIASES (NOT raw topic strings) on which the project's Ed25519 signature is required. |
| `publishes` | `String`[] | no |  |  | Kafka topics this service publishes from designer code that is NOT a library module, declared so the project's producer census counts them as produced. |

## Constraints

`INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`, `INVALID_HTTP_PORT`, `RETIRED_DB_TYPE`

Messages and fixes: the full page.
