# Auth module authoring, page 1: what the module is

One section page of the auth module procedure. The card [`../auth-blueprint.md`](../auth-blueprint.md) holds the steps and one line
per rule (ids `AB1.<k>` for this page); this page holds the full text. Read it when a step or a
rule of the card sends you here, once per run. "Section N" in the text names a section of the
former single file; the card's section table says which page holds it.

## 1. What the module is — do NOT design a custom auth service

The compiler generates a complete `auth` microservice from the
`authentication` module: user management, login/logout, verification flows,
RBAC/PBAC access control, and optionally multi-tenancy. **Configure the
module — never reinvent it as a domain service.** No `userAccount` data
object, no `login` BusinessApi in a domain service, ever.

### Structural map — how it differs from the generic service shape

The module lives at the project-root path `authentication` (NOT under
`services/`), and its chapters are auth-specific — there is no
`serviceSettings`/`dataObjects`-first shape here. Top-level pattern
`ProjectAuthentication`:

| Blueprint path | Pattern | What it holds |
|---|---|---|
| `authentication/authenticationEssentials` | `AuthBasics` | JWT / SSO / API-key / cookie settings, refresh tokens, `documentation` |
| `authentication/loginDefinition/userSettings` | `LoginDefUserSettings` | login identifier, name type, verification-required flags, public-register flag, super-admin fields (framework-stamped — see below) |
| `authentication/loginDefinition/tenantSettings` | `LoginDefTenantSettings` | `useMultiTenantFeature` + `configuration` (`tenantName`, `tenantRegisterIsPublic`, ...) |
| `authentication/verificationServices/<block>` | `EmailVerification` etc. | `emailVerification`, `mobileVerification`, `passwordResetByEmail`, `passwordResetByMobile`, `email2Factor`, `mobile2Factor` — each an activation block (`<x>IsActive` + `configuration`) |
| `authentication/accessControl/roleSettings` | `RBACSettings` | `rbacIsActive` + `configuration.roleItems[]` — the CUSTOM role list |
| `authentication/socialLogins/<provider>` | per-provider setting (LEGACY location) | still read, but do not author new social logins here: they go to `projectSettings/socialLoginProvidersSettings` (step 4) |
| `authentication/userProperties` | `DataProperty[]` | custom user fields beyond the defaults — an ARRAY chapter |
| `authentication/tenantProperties` | `DataProperty[]` | custom tenant fields — multi-tenant only |
| `authentication/businessLogic/<ApiName>` | `BusinessApi` | custom APIs added to the auth service (rare) — the generic procedure applies |

The generated service builds under the system service name **`auth`**.
