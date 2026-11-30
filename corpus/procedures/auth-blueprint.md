# Auth module authoring — core procedure

Harness-agnostic. Every step names the blueprint path it reads or edits. Extracted
from the Ada corpus (#4400); provenance and translation notes in
`../README.md`. This guide is the authentication-module counterpart of
`blueprint-authoring.md` — read that first; everything it says about tool
semantics (section 3), the authoring loop (section 9), MScript descriptors,
and result discipline applies here unchanged. This guide covers only what is
DIFFERENT about the auth module.

**Task shape.** You are given the project's `auth-spec` (the design document
`design/auth-spec.md`, written in the design phase) and the current blueprint state. You
configure the `authentication` module in the blueprint, validate it clean, and
prove completeness against the spec.

**Lifecycle position: Phase 2** (`project-lifecycle.md`). Auth is authored
AND BUILT before any domain service is started — domain authoring reads the
live user/tenant/role shapes, and those exist only after auth is written.
Skip the phase entirely when `project-basic-setup` sets
`hasAuthentication: false`.

---

**This file is the card.** It holds the steps and every rule of the procedure as an id
(`AB<section>.<k>`) and one line. The full text of each section is a page of its own in the
folder `auth-blueprint/` next to this file. Read the card fully once; open a page when a step or
a rule needs its detail (a shape, a code, an example), once per run, never all up front.

| § | Page | Open it when |
|---|---|---|
| 1 | [`01-module-shape.md`](auth-blueprint/01-module-shape.md) | you need the module's paths and patterns |
| 2 | [`02-design-decisions.md`](auth-blueprint/02-design-decisions.md) | you settle tenancy, names, roles, verification |
| 3 | [`03-write-order.md`](auth-blueprint/03-write-order.md) | you write a section of the module |
| 4 | [`04-bootstrap.md`](auth-blueprint/04-bootstrap.md) | an import, a replacement or the super-admin pair |
| 5 | [`05-validate-gate.md`](auth-blueprint/05-validate-gate.md) | you validate, build, gate and report |

## The steps

1. **Read the module shape** (§1) and the current `authentication` subtree once.
2. **Answer checklist A-K** (§2) before the first write; record each deviation from the spec.
3. **Write section by section in the order of §3**, only what differs from the current state.
4. **Leave the bootstrap pair alone** (§4) unless a sanctioned import or setup needs it.
5. **Validate, build `auth`, run the completeness gate and report** (§5).

## Rules (id and one line; the page holds the full text)

### 1. The module: [`01-module-shape.md`](auth-blueprint/01-module-shape.md)

- **AB1.1 Configure the module — never reinvent it as a domain service**: no `userAccount` object, no domain `login` API.
- **AB1.2 Structural map**: the module lives at `authentication` (not `services/`), pattern `ProjectAuthentication`.
- **AB1.3 `auth`** is the system service name the module builds under.

### 2. Design decisions: [`02-design-decisions.md`](auth-blueprint/02-design-decisions.md)

- **AB2.1 A. Multi-tenancy** means isolated organizations; marketplaces and consumer apps are single-tenant.
- **AB2.2 A user belongs to exactly ONE tenant**: no membership table, active-tenant role, switch endpoint or identity link.
- **AB2.3 Choosing the tenant**: the outermost thing; nothing above it needs to see across.
- **AB2.4 B. Login identifier** `email` | `mobile` | `emailOrMobile`; **C. User name type** `asNamePair` = `name` + `surname`, nothing in `userProperties`.
- **AB2.5 D. Custom roles** only beyond the built-ins; never redefine them.
- **AB2.6 `admin` is not available in multi-tenant projects** (`RBAC_ROLE_NAME_RESERVED`, `MULTI_TENANT_ADMIN_ROLE_REFERENCE`); nor is `user`.
- **AB2.7 The ORDINARY member role is ALWAYS the built-in one**; a domain word for it is not a role.
- **AB2.8 An invitation is not that gate**: a custom role needs an admin-approval gate before a capability.
- **AB2.9 Two tests before you accept a custom role**: no permission changes without it; no role-write hole in identity.
- **AB2.10 Roles are not badges**: an earned label is a data object (`AUTH_USER_ROLE_WRITE_UNGUARDED`).
- **AB2.11 E. Social logins**, **F/G** verification, **I/J** properties, **K** custom APIs: only what the spec requires.
- **AB2.12 Defaults — never redeclare these**: the standard user and tenant fields (`AUTH_USER_PROPERTY_NAME_RESERVED`).

### 3. Write order: [`03-write-order.md`](auth-blueprint/03-write-order.md)

- **AB3.1 Scaffold-then-fill**: validate after every write, read `authentication` once.
- **AB3.2 partial merge** is the workhorse; a complete value for wholesale chapters and new named items.
- **AB3.3 `usersHaveMultipleRoles`** makes `roleId` an array; decide it before the first auth build.
- **AB3.4 `projectSettings/socialLoginProvidersSettings`**: one entry per brand, placeholders only (`SOCIAL_LOGIN_LEGACY_LOCATION`).
- **AB3.5 `verificationTemplate` is the ONE REQUIRED key** of a `VerificationConfig`; adapt the pattern's default.
- **AB3.6 Activating email verification without an email send channel** is a silent failure; confirm the entry first.
- **AB3.7 `authentication/userProperties`** is the COMPLETE array; "required when" is a `requirementCheck`.
- **AB3.8 `authentication/builtInApiChecks`** adds rules to built-in APIs (`AUTH_API_NAME_SHADOWED`).

### 4. Bootstrap ownership: [`04-bootstrap.md`](auth-blueprint/04-bootstrap.md)

- **AB4.1 Ordinary authoring uses narrow merges** that omit the bootstrap fields (`SUPERADMIN_PASSWORD_MISSING`).
- **AB4.2 For a sanctioned import**: sanitize, keep the destination pair, report presence booleans only.
- **AB4.3 A missing raw identifier** is unverified (`SUPERADMIN_BOOTSTRAP_UNVERIFIED`), not unusable.
- **AB4.4 For a never-seeded new destination** a private pair needs specific owner authorization.
- **AB4.5 effective** env differs from the raw blueprint; inspect only secret-free presence facts.
- **AB4.6 The auth bootstrap seed is insert-only**: never delete, reseed or mutate the account.

### 5. Validate, build, gate: [`05-validate-gate.md`](auth-blueprint/05-validate-gate.md)

- **AB5.1 Validate the module** to zero errors; Phase 3 waits for a clean `authentication`.
- **AB5.2 Machine completeness gate**: diff the spec's inventory against the live state.
- **AB5.3 Report**: sections, validation, role mappings, dropped reserved names, deviations.
