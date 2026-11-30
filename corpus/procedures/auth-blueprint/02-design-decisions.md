# Auth module authoring, page 2: design decisions

One section page of the auth module procedure. The card [`../auth-blueprint.md`](../auth-blueprint.md) holds the steps and one line
per rule (ids `AB2.<k>` for this page); this page holds the full text. Read it when a step or a
rule of the card sends you here, once per run. "Section N" in the text names a section of the
former single file; the card's section table says which page holds it.

## 2. Resolve design decisions (checklist, from `auth-spec`)

Answer ALL of these before writing anything. The spec is a SOURCE, not law
(`blueprint-authoring.md` section 2): resolve spec errors by designing what
is right and recording the deviation in your report and the handoff.

- **A. Multi-tenancy** — strict rule: multi-tenant means each
  organization's data is isolated from all others (SaaS platforms,
  white-label tools). Marketplaces ("sellers and buyers", shared catalog),
  consumer apps, and personal apps are NOT multi-tenant — users from
  different groups interacting with shared data is single-tenant.
  - **A user belongs to exactly ONE tenant. This is not a limitation to
    design around — it is what isolation MEANS.** A person who works in two
    tenants registers twice, with the same email if they like; those are two
    accounts that happen to share an address, and nothing links them.
    "Switching" is signing in to the other one. A shared user row spanning
    tenants would be a join between two tenants that are supposed to be
    unable to see each other.
  - So NEVER design around it: no per-tenant membership table as the
    authorization source of truth, no "the session's roleId is the role in
    the ACTIVE tenant", no tenant-switch endpoint, no cross-tenant identity
    link. A design that needs those has either mis-chosen the tenant or is
    not multi-tenant at all.
  - **Choosing the tenant: it is the outermost thing, and isolation lives
    there.** If the unit you called the tenant has something ABOVE it that
    owns several of them, that unit is a division inside a tenant, not a
    tenant — and the project is probably single-tenant with an ordinary
    owning entity. Name the tenant so that nothing above it needs to see
    across.
- **B. Login identifier** — `email` (default) | `mobile` | `emailOrMobile`.
- **C. User name type** — `asFullname` (default) | `asNamePair`.
  `asNamePair` AUTO-CREATES `name` + `surname` as standard user fields.
  When the spec asks for any variant of a two-part personal name
  (first/last, given/family, forename/surname, firstName/lastName), the
  correct action is `userNameType: asNamePair` and NOTHING in
  `userProperties` — adding `firstName`/`lastName`/`givenName`/... as
  custom properties gives the user record four fields for two concepts.
  The OpenAPPL naming for first/last name is `name` + `surname`, period;
  the spec's prose wording does not change the column names.
- **D. Custom roles** — only roles BEYOND the built-in system set.
  Single-tenant built-ins: `superAdmin`, `admin`, `user`. Multi-tenant:
  SaaS-level `superAdmin` / `saasAdmin` / `saasUser`, tenant-level
  `tenantOwner` / `tenantAdmin` / `tenantUser`. Never redefine built-ins.
  - **`admin` is not available in multi-tenant projects; use `superAdmin` /
    `saasAdmin`** (#5701). The multi-tenant platform operator is those two
    only. A role item named (or valued) `admin` is RBAC_ROLE_NAME_RESERVED, and
    `admin` in any `checkRoles` / `absoluteRoles` / other session-role list is
    MULTI_TENANT_ADMIN_ROLE_REFERENCE (ERROR). A tenant-level administrator is
    the built-in `tenantAdmin` or a differently named role (`storeAdmin`).
  - **`user` is not available in multi-tenant projects either; use
    `tenantUser` / `saasUser`** (#5886). Every role-write door refuses it
    (400 ROLE_NOT_DEFINED), a role item named or valued `user` is
    RBAC_ROLE_NAME_RESERVED, and `user` in a session-role list is
    MULTI_TENANT_USER_ROLE_REFERENCE (ERROR).
  - **The ORDINARY member role is ALWAYS the built-in one** — `user`
    single-tenant, `tenantUser` multi-tenant — however that member arrives.
    Public signup, an emailed invitation, an admin creating the account by
    hand: the route in does not change the tier. The built-in ladder already
    spells the tiers out (`tenantOwner` owns the tenant, `tenantAdmin`
    administers it, `tenantUser` works in it), so a project that needs a
    tier BELOW admin needs `tenantUser`, not a new role. Registration can
    only auto-assign a built-in; everything else requires a grant.
  - A domain word for that member (`customer`, `founder`, `patient`,
    `member`, `student`, `recruiter`, `agent`, ...) is descriptive, NOT a
    custom role — map it to the built-in.
  - A domain word becomes a real custom role ONLY when an explicit
    admin-approval gate stands between the person and a CAPABILITY: KYC,
    document verification, application acceptance. "Sellers register but
    activate after admin review" → `seller` IS a role; "founders register
    and immediately compete" → `founder` is just `user`.
    **An invitation is not that gate.** Being invited is how membership is
    created, not an approval of a capability after review — every
    multi-tenant product invites its members, so "only an admin can invite
    them" justifies no role at all.
  - **Two tests before you accept a custom role.** (1) Remove it, put the
    person on the built-in tier, and re-read every API's `checkRoles`: if no
    permission changes, it is not a role. (2) Look at what it costs: a
    custom role that forces a NEW role-assignment API onto auth — above all
    an `M2MAllowed` or `apiInSaasLevel` write on `user` — is the signal
    that the role is wrong. Re-run test (1) before accepting that API,
    because punching a role-write hole in identity is a permanent cost paid
    for a naming preference.
  - **Roles are not badges** (#5883). A label a user earns (premium, gold,
    verified seller) is a BADGE: an ordinary data object with its own apis
    (a userBadge pattern is planned), never a role change. An authored auth
    api or crud action that writes the user's roleId is
    AUTH_USER_ROLE_WRITE_UNGUARDED (non-bypassable). The one exception is a
    real role change after an operation, run by a service: a create / update
    api on `user` declaring requiredCallerKind "machineWithoutUserIdentity"
    (plus M2MAllowed true, loginRequired left on) that writes roleId in its
    own dataClauseItems. The framework then refuses a caller carrying a user
    identity and stores only a declared role, never an administrator role
    (400 ADMINISTRATOR_ROLE_NOT_ASSIGNABLE), never a SaaS-level role
    saasAdmin / saasUser (400 SAAS_ROLE_GRANT_FORBIDDEN: a machine caller is
    no SaaS operator) and never an empty role list under multiple roles
    (400 ROLE_LIST_EMPTY). Prefer the badge.
- **E. Social logins** — only providers explicitly required.
- **F/G. Email / mobile verification** — enable only when the product
  needs it; decide whether it is required for login
  (`emailVerificationRequiredForLogin` / `mobileVerificationRequiredForLogin`
  on `userSettings`).
- **H. Super-admin bootstrap ownership** — preserve the destination's
  creation-stamped configuration; import and authorized new-destination
  setup require the section-4 procedure.
- **I/J. Custom user / tenant properties** — ONLY fields beyond the
  defaults below.
- **K. Custom BusinessApis** on the auth service — only when the spec
  describes auth-layer operations no existing pattern covers (rare). The
  FRAMEWORK auth APIs (login, logout, register, currentuser, the
  `/api/auth/verify/*` flows) ship with their own pre-baked access pattern
  — never author `authOptions` gates for them, and never re-describe them
  as custom APIs; section K is strictly for genuinely new auth-layer
  operations.

### Defaults — never redeclare these

User object (always present): `id`, `isActive`, `createdAt`, `updatedAt`,
`roleId`, `avatar`, `email`, `emailVerified`, `password`, `fullname` OR
`name`+`surname`, `mobile`, `mobileVerified`, the tenant-id field.
Tenant object (when multi-tenancy is on): `id`, `name`, `codename`,
`fullname`, `avatar`, `ownerId`, `isActive`, `createdAt`, `updatedAt`.

The validator rejects verbatim collisions with reserved names
(`AUTH_USER_PROPERTY_NAME_RESERVED`); semantic duplicates (`firstName`,
`tenantName`, `displayName`, `organizationName` for the tenant's primary
label) slip past it but are still wrong by design — the validator not
catching them is not permission. Custom properties are for fields beyond
the standard shape: `department`, `bio`, `country`, `ccEmail`, ...
