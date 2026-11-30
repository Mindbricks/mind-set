# MScript (brief)

**Level:** `unclassified` · **Family:** [Standalone patterns](../ontology/families.md#standalone-patterns)

Full page: [MScript.md](./MScript.md) · Ontology: [MScript in Part 1](../ontology/MScript.md)

Represents an OpenAPPL expression used for logic, validation, or configuration.

### Runtime helpers callable from your code

| Helper | How your code reaches it | What it does | Languages |
| --- | --- | --- | --- |
| `LIB` | global `LIB` in every code slot | The service library registry: `LIB.<moduleName>(...)` calls a `library.functions[]` module of this | nodejs, java, dotnet, python |
| `API` | global `API` in every code slot | The internal-call registry: `API.<apiName>(params)` runs a business API of this service in process | nodejs, java, dotnet, python |
| `runMScript` | bare `runMScript` in MScript slots and action bodies; `const { runMScript } = require("common")` | The diagnostic envelope generated code evaluates MScript in. | nodejs |
| `hashPassword` | `this.hashPassword(...)` in MScript slots and action bodies | `this.hashPassword(plain)` resolves a bcrypt hash (cost 10). | nodejs |
| `hashCompare` | `this.hashCompare(...)` in MScript slots and action bodies | `this.hashCompare(plain, hashed)` resolves `true` when `plain` matches the bcrypt hash; a stored | nodejs |
| `doCheckPermission` | `this.doCheckPermission(...)` in MScript slots and action bodies | `this.doCheckPermission(permissionName, objectId?)` resolves whether the session holds | nodejs |
| `doCheckMembership` | `this.doCheckMembership(...)` in MScript slots and action bodies | `this.doCheckMembership(dataObjectName, objectKey, userKey, requiredRoles)` resolves whether | nodejs |
| `getMembershipOf<Object>` | `this.getMembershipOf<Object>(...)` in MScript slots and action bodies | Generated per object with `membershipSettings.hasMembership` | nodejs |
| `collectMembershipOf<Object>` | `this.collectMembershipOf<Object>(...)` in MScript slots and action bodies | Generated per object with `membershipSettings.hasMembership` | nodejs |

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `js` | `Text` | no |  |  | JavaScript expression source — the reference form, and the only portable one. |
| `ts` | `Text` | no |  |  | TypeScript expression source. |
| `python` | `Text` | no |  |  | Python-native expression source for python services. |
| `go` | `Text` | no |  |  | Go-native expression source for golang services. |
| `java` | `Text` | no |  |  | Java-native expression source for java services. |
| `csharp` | `Text` | no |  |  | C#-native expression source for dotnet services. |
| `php` | `Text` | no |  |  | PHP-native expression source for php services. |
| `rust` | `Text` | no |  |  | Rust-native expression source for rust services. |

## Constraints

`DOTNET_NATIVE_LIB_CONTAINER_UNSUPPORTED`, `INTERNAL_API_LANE_UNSUPPORTED`, `INTERNAL_API_NAME_CASE_MISMATCH`, `INTERNAL_API_NO_CONTROLLER`, `INTERNAL_API_NOT_FOUND`, `INVALID_FIELD_TYPE`, `INVALID_MSCRIPT_SYNTAX`, `LIB_BARE_FUNCTION_MEMBER_ACCESS`, `LIB_DBLAYER_RAW_WHERE_USES_MQUERY`, `LIB_MODULE_NOT_FOUND`, `LIB_PROPERTY_NOT_FOUND`, `LOOP_INNER_RESULT_NOT_ON_THIS`, `MSCRIPT_API_COMPUTED_ACCESS`, `MSCRIPT_ASYNC_API_NOT_AWAITED`, `MSCRIPT_BARE_IDENTIFIER`, `MSCRIPT_CSHARP_PARSER_UNAVAILABLE`, `MSCRIPT_DBLAYER_ACCESSOR_UNDEFINED`, `MSCRIPT_ENUM_LITERAL_CASE`, `MSCRIPT_ENUM_LITERAL_UNKNOWN`, `MSCRIPT_FETCHED_PROPERTY_UNKNOWN`, `MSCRIPT_FLAT_INSTANCE_FIELD_READ`, `MSCRIPT_INTERSERVICE_RESULT_PROPERTY_UNKNOWN`, `MSCRIPT_LEGACY_STRING_FORM`, `MSCRIPT_LIB_CALL_IN_SYNC_CALLBACK`, `MSCRIPT_LIB_RESULT_VAR_NOT_AWAITED`, `MSCRIPT_LIST_AUTO_FILTER_BARE_READ`, `MSCRIPT_MQUERY_FIELD_NOT_IN_VIEW`, `MSCRIPT_MQUERY_UNKNOWN_COLUMN`, `MSCRIPT_NO_SOURCE_FOR_TARGET_LANGUAGE`, `MSCRIPT_NOT_AN_EXPRESSION`, `MSCRIPT_NULLABLE_INSTANCE_UNGUARDED_DEREF`, `MSCRIPT_NULLABLE_MEMBER_UNGUARDED`, `MSCRIPT_PARAMETER_BARE_THIS`, `MSCRIPT_READ_GATE_NULL_DATA`, `MSCRIPT_SOURCE_SYNTAX_SUSPECT`, `MSCRIPT_THIS_ID_UNBOUND`, `MSCRIPT_UNDECLARED_REFERENCE`, `MSCRIPT_UNKNOWN_CONTEXT_FIELD`, `MSCRIPT_UNKNOWN_ROOT_BINDING`, `MSCRIPT_UNKNOWN_SOURCE_KEY`, `OPAQUE_LIB_ASYNC_UNKNOWN`, `SESSION_FIELD_UNKNOWN`

Messages and fixes: the full page.
