# ProjectAuthentication (brief)

**Level:** `module` · **Family:** [ProjectAuthentication](../ontology/families.md#projectauthentication)

Full page: [ProjectAuthentication.md](./ProjectAuthentication.md) · Ontology: [ProjectAuthentication in Part 1](../ontology/ProjectAuthentication.md)

Defines the authentication and authorization configuration for the entire project.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `authenticationEssentials` | [`AuthBasics`](./AuthBasics.brief.md) | yes |  |  | Basic authentication settings for the project. |
| `loginDefinition` | [`LoginDefinition`](./LoginDefinition.brief.md) | yes |  |  | Specifies how users, user groups, and tenants are defined in the project's data model. |
| `verificationServices` | [`VerificationServices`](./VerificationServices.brief.md) | yes |  |  | Defines optional verification flows such as password reset, email confirmation, mobile verification, and 2FA. |
| `accessControl` | [`AccessControl`](./AccessControl.brief.md) | yes |  |  | Specifies permission-based access control settings. |
| `socialLogins` | [`SocialLoginSettings`](./SocialLoginSettings.brief.md) | no |  |  | Configuration for allowing users to sign in or register using external identity providers. |
| `sessionGeoSensitivity` | [`SessionGeoSensitivity`](./SessionGeoSensitivity.brief.md) | no |  |  | Location-sensitivity rules for sessions. |
| `foreignPermissionProvider` | [`ForeignPermissionProvider`](./ForeignPermissionProvider.brief.md) | no |  |  | Optional delegation of per-BusinessApi authorization to a FOREIGN permission server (a centralized policy engine), declared once here and generated into EVERY |
| `profileSettings` | [`ProfileSettings`](./ProfileSettings.brief.md) | no |  |  | Declares whether OTHER people may read a user's profile, and which of the user's own custom properties they see. |
| `userProperties` | [`DataProperty`](./DataProperty.brief.md)[] | no |  |  | Defines additional properties to include in the user data object. |
| `tenantProperties` | [`DataProperty`](./DataProperty.brief.md)[] | no |  |  | Defines additional properties to include in the tenant data object, alongside the built-ins the auth service always emits: `name`, `codename` (unique |
| `businessLogic` | [`BusinessApi`](./BusinessApi.brief.md)[] | no |  |  | Custom Business APIs to be included in the generated auth service. |
| `builtInApiChecks` | [`BuiltInApiCheck`](./BuiltInApiCheck.brief.md)[] | no | `[]` |  | Validation checks attached to the BUILT-IN auth APIs, the ones the auth service generates itself (`createUser`, `updateUser`, `updateUserRole`, `registerUser` |
| `dataObjects` | [`DataObject`](./DataObject.brief.md)[] | no |  |  | Custom DataObject definitions to host IN the generated auth service (the process that owns the givenPermission table). |

## Constraints

`REQUIRED_FIELD_MISSING`, `DUPLICATE_ASSET_NAME`, `ABAC_PERMISSIONS_WITHOUT_GROUPS`, `AUTH_API_NAME_RETIRED`, `AUTH_API_NAME_SHADOWED`, `AUTH_APIKEY_CUSTOM_CREATE`, `AUTH_SESSION_COOKIE_MAX_AGE_INVALID`, `AUTH_TENANT_COMPOSITE_INDEX_SINGLE_FIELD`, `AUTH_TENANT_COMPOSITE_INDEX_SUPERSEDES_UNIQUE_NAME`, `AUTH_TENANT_NAME_REQUIRED`, `AUTH_TOKEN_LIFETIME_EXCESSIVE`, `AUTH_TOKEN_PERIOD_INVALID`, `AUTH_USER_ROLE_WRITE_UNGUARDED`, `BUILTIN_API_CHECK_NAME_COLLISION`, `BUILTIN_API_CHECK_SKIPPED_FOR_ABSOLUTE_ROLES`, `BUILTIN_API_CHECK_STEP_INVALID`, `BUILTIN_API_CHECK_UNKNOWN_REFERENCE`, `BUILTIN_API_UNKNOWN`, `FOREIGN_PERMISSION_BINDING_QUERY_IGNORED_FOR_GRPC`, `FOREIGN_PERMISSION_PROVIDER_GRPC_FIELD_MISSING`, `FOREIGN_PERMISSION_PROVIDER_REST_FIELD_MISSING`, `LOGIN_2FA_ON_OPTIONAL_IDENTITY`, `MACHINE_SESSION_RETIREMENT_LANGUAGE`, `MACHINE_SESSION_RETIREMENT_SHAPE`, `MOBILE_FLAG_WITHOUT_MOBILE_FIELD`, `MSCRIPT_UNKNOWN_ROOT_BINDING`, `SOCIAL_LOGIN_WITHOUT_EMAIL_FIELD`, `USER_LEVEL_2FA_LANGUAGE`, `USER_LEVEL_2FA_LANGUAGE_UNSUPPORTED`, `USER_LEVEL_2FA_WITHOUT_FLOW`, `VERIFICATION_FLOW_MISMATCH`, `VERIFICATION_FLOW_MISMATCH_BY_DEFAULT`, `VERIFICATION_MODE_INERT`

Messages and fixes: the full page.
