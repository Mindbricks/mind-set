# Auth module authoring, page 3: write order

One section page of the auth module procedure. The card [`../auth-blueprint.md`](../auth-blueprint.md) holds the steps and one line
per rule (ids `AB3.<k>` for this page); this page holds the full text. Read it when a step or a
rule of the card sends you here, once per run. "Section N" in the text names a section of the
former single file; the card's section table says which page holds it.

## 3. Write order (sharded — one section per write)

Scaffold-then-fill: derive the write list from your decisions first, then
execute it. After every write run `mindset validate blueprint.json` and
resolve every error (`blueprint-authoring.md` section 3). Sections whose
current value already matches the spec need no write: plan against the
actual state (read `authentication` in `blueprint.json` once; the module
subtree is small enough to read whole).

Most auth writes touch EXISTING populated sections, so the workhorse here
is a **partial merge** (omitted keys survive; an explicit `null` clears
the key it names), unlike domain services, where whole new named items
dominate. Write a complete value for chapters you replace wholesale
(`userProperties`) and for new named items (`businessLogic/<ApiName>`).

1. **`authentication/loginDefinition/userSettings`**: merge in only the
   fields you change: `primaryLoginIdentifier`,
   `userNameType`, verification-required flags, `userRegisterIsPublic`.
2. **`authentication/loginDefinition/tenantSettings`** — multi-tenant:
   `{ useMultiTenantFeature: true, configuration: { tenantName,
   tenantRegisterIsPublic, ... } }`. To disable:
   `{ useMultiTenantFeature: false, configuration: null }`.
3. **`authentication/accessControl/roleSettings`** — custom roles only:
   `{ rbacIsActive: true, configuration: { roleItems: [{ name, value },
   ...] } }`. Built-ins are managed by the framework — never list them.
   `configuration.usersHaveMultipleRoles: true` makes `user.roleId` (and
   `session.roleId`) a String ARRAY: grants take `roleId: [...]`, role gates
   pass on ANY held role, and membership filters use the array operator
   (`{ roleId: { $overlap: ['staff'] } }`); off, `roleId` is a single string.
   Decide it BEFORE the first auth build — flipping it on a project that
   already has user rows is a manual column retype (the boot reconcile
   refuses scalar<->array), documented in the framework's rbac page. The
   `[].concat(this.session?.roleId ?? []).includes(role)` idiom reads both.
4. **`projectSettings/socialLoginProvidersSettings`** — social login is a
   provider family, written OUTSIDE this module: ONE entry per required
   brand in `socialLoginProviders`, e.g.
   `{ name: "google", provider: "google", configuration: { clientId,
   clientSecret }, emailVerification: "providerSignal" }` (apple:
   `clientId` = the Services ID, `teamId`, `keyId`, `privateKey`;
   microsoft: optional `tenant`). `openappl/spec/SocialLoginProviderConfig.md`
   describes the configuration; the compiler checks the exact key set of each
   brand. There is no enable flag:
   an entry in the list is active. A second entry of the same brand is a
   validation ERROR; a different client per environment is an environment
   value of the one entry, not a second entry. Placeholder credential VALUES
   are acceptable only as named env-style placeholders (`"GOOGLE_CLIENT_ID"`);
   real secrets are entered by the user on the hosting platform, never
   authored into the blueprint; missing credentials do not fail validation
   (the login route answers a typed 503 until they are set).
   The older `authentication/socialLogins` block (`use<X>Login` +
   `configuration`) still works and validation marks each enabled brand
   there with the INFO `SOCIAL_LOGIN_LEGACY_LOCATION`. Do not add a brand
   to both places (the provider entry wins, WARNING
   `SOCIAL_LOGIN_PROVIDER_SHADOWS_LEGACY`); moving an existing project's
   legacy entries is the user's call; when the user asks for it, move each
   brand in one edit (add the provider entry, drop the legacy brand) so no
   brand ever sits in both sections.
5. **`authentication/verificationServices/<block>`** — the activation
   block plus a `VerificationConfig`. **`verificationTemplate` is the ONE
   REQUIRED key of that config** (`resendTimeWindow`, `expireTimeWindow`
   and `verificationType` are all optional with defaults 60 / 86400 /
   `byCode`), so a `configuration` written without it fails validation:

   ```json
   "emailVerification": {
     "emailVerificationIsActive": true,
     "configuration": {
       "verificationType": "byCode",
       "resendTimeWindow": 60,
       "expireTimeWindow": 86400,
       "verificationTemplate": "<ejs source — see below>"
     }
   }
   ```

   The template is EJS source rendered with the verification data (the user
   object included); the variables the framework binds are `secretCode`,
   `codeIndex`, `userId`, `expireTime` and `verificationType`. Do not invent
   one from scratch: read the pattern's own default in
   `openappl/spec/VerificationConfig.md` / `openappl/spec/EmailVerification.md`
   (and their `openappl.json` entries) and adapt it; it
   already branches on `verificationType` and renders the expiry in human
   units. Same shape family for `mobileVerification` (a plain-text template,
   not HTML) and the password-reset / 2FA blocks.

   **Activating email verification without an email send channel is a
   silent failure.** Verification mail
   goes out through a `kind: "email"` entry of
   `projectSettings/notificationProvidersSettings`; with no such entry (or
   with one whose credentials are still blank) the framework routes every
   verification mail at its built-in mock SMTP endpoint — **reporting SUCCESS
   where that sink host is provisioned (no error anywhere, and no code ever
   reaches a user) and failing the send LOUDLY where it is not** (SMTP
   connect timeouts, retries, `failed` delivery rows that read like an
   outage). Neither is delivery. Before turning `emailVerificationIsActive`
   on, confirm that entry exists; if Phase 1 did not create one, say so in
   the report rather than shipping a login flow nobody can complete.
6. **`authentication/userProperties`**: write the
   COMPLETE array (an array chapter is the complete set — a partial array
   drops the missing members). Each item is a `DataProperty` in the same
   shape as domain-service properties (`basicSettings`, optional
   activation blocks); Enum properties set `basicSettings.enumOptions`
   directly. A spec line "required when <condition>" is a
   `basicSettings.requirementCheck` (`isRequired: false`, the condition as
   MScript over `this.<property>`, `this.roleId` for the role): it holds on
   the built-in user APIs too.
7. **`authentication/tenantProperties`** — same, multi-tenant only.
8. **`authentication/builtInApiChecks`** — the spec's built-in checks, the
   COMPLETE array: one entry per check, `apiName` (the built-in API),
   `workflowStep` (an `after<Step>` of its crud type, `afterCheckParameters`
   for a request field on a create, `afterFetchInstance` or later to read
   the stored user on an update) and a `validation` (`ValidationAction`,
   status 400 or 422). Never author a custom API with a built-in's name to
   add a rule (`AUTH_API_NAME_SHADOWED`).
9. **`authentication/businessLogic/<ApiName>`** — one bundled write per
   API at its named-item path, exactly per `blueprint-authoring.md`
   sections 4-7 (explicit-mode arrays, milestones, validation gotchas all
   apply).
