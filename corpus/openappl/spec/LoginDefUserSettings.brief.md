# LoginDefUserSettings (brief)

**Level:** `section` · **Family:** [LoginDefinition](../ontology/families.md#logindefinition) (domain `ProjectAuthentication`)

Full page: [LoginDefUserSettings.md](./LoginDefUserSettings.md) · Ontology: [LoginDefUserSettings in Part 1](../ontology/LoginDefUserSettings.md)

Defines how users are stored, managed, and authenticated within the project.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `primaryLoginIdentifier` | `PrimaryLoginIdentifier` | no | `"email"` | `email`, `mobile`, `emailOrMobile` | Specifies which field is used as the primary login identifier. |
| `superAdminIdentifier` | `String` | no | `"admin@admin.com"` |  | The login identifier of the super admin user. |
| `superAdminPassword` | `String` | no | `"superadmin"` |  | The bootstrap password of the super admin user, seeded into the project database in EVERY environment (dev, preview, stage, prod) so a freshly deployed project |
| `userNameType` | `UserNameType` | no | `"asFullname"` | `asFullname`, `asNamePair` | Specifies whether the user's name will be stored as a single 'fullname' or as separate 'name' and 'surname' fields. |
| `superAdminData` | [`DataMapItem`](./DataMapItem.brief.md)[] | no |  |  | Preset values for the super admin user. |
| `userGroupsActive` | `Boolean` | no | `false` |  | Indicates whether user group functionality is enabled. |
| `userGroupsInTenantLevel` | `Boolean` | no | `false` |  | If true, user groups are defined per tenant; otherwise, they are defined globally across the SaaS. |
| `secondaryIdentifierPresence` | `SecondaryIdentifierPresence` | no | `"none"` | `none`, `optional`, `required` | Controls whether the non-primary identifier field (mobile when email is primary, email when mobile is primary) is stored in the user data model. |
| `dualIdentifierRegistration` | `DualIdentifierRegistration` | no | `"atLeastOne"` | `atLeastOne`, `both` | Only applies when primaryLoginIdentifier is 'emailOrMobile'. |
| `secondaryMobileIsUnique` | `Boolean` | no | `false` |  | Opt-in uniqueness of the SECONDARY mobile (default false). |
| `emailVerificationRequiredForLogin` | `Boolean` | no | `true` |  | Indicates whether users must verify their email address before they can log in. |
| `mobileVerificationRequiredForLogin` | `Boolean` | no | `false` |  | Indicates whether users must verify their mobile number before logging in. |
| `mobile2FARequiredForLogin` | `Boolean` | no | `false` |  | Indicates whether two-factor authentication via mobile is required during login. |
| `email2FARequiredForLogin` | `Boolean` | no | `false` |  | Indicates whether two-factor authentication via email is required during login. |
| `allowUserLevel2FA` | `Boolean` | no | `false` |  | Opt-in per-user login second factor. |
| `userRegisterIsPublic` | `Boolean` | no | `true` |  | Determines if users can self-register. |
| `registrationExcludedUserProperties` | `String`[] | no |  |  | Custom user properties (declared in `authentication.userProperties`) that the PUBLIC registration door must not accept. |
| `systemManagedUserProperties` | `String`[] | no | `[]` |  | Custom user properties (declared in `authentication.userProperties`) that NO built-in user API binds: the value is maintained by the system - a project API |
| `loginBlockedProperty` | `String` | no |  |  | Names ONE custom user property (declared in `authentication.userProperties`) whose value decides whether the account may log in at all — the moderation / |
| `loginBlockedValues` | `String`[] | no |  |  | The values of `loginBlockedProperty` that REFUSE a login. |
| `loginBlockedErrorCode` | `String` | no | `"errMsg_AccountBlocked"` |  | The error code / message the refusal carries, so a frontend can tell a moderation block apart from a refused credential (401 `errMsg_InvalidCredentials`) |
| `loginBlockedStatus` | `ErrorStatus` | no | `"403"` | 9 values, see [ErrorStatus](./LoginDefUserSettings.md#errorstatus) | The HTTP status the refusal returns. |
| `loginThrottle` | [`LoginThrottleSettings`](./LoginThrottleSettings.brief.md) | no |  |  | Brute-force protection of the password login. |
| `archivedIdentifierReuse` | `ArchivedIdentifierReuse` | no | `"afterDays"` | `afterDays`, `never` | When the login identifier (email / mobile) of an ARCHIVED user account may register a new account. `afterDays` (the default) keeps the identifier reserved |
| `archivedIdentifierHoldDays` | `Integer` | no | `30` |  | How many days an archived account's login identifier stays reserved when `archivedIdentifierReuse` is `afterDays`. |
| `selfArchive` | `SelfArchiveMode` | no | `"enabled"` | `enabled`, `adminOnly`, `disabled` | The built-in self-delete door `archiveProfile` (`DELETE /archiveprofile/:userId`, an owner archiving their own account). `enabled` (the default, the historical |
| `announceLoginEvent` | `Boolean` | no | `true` |  | Whether a successful login publishes the `<codename>-auth-service-user-logged-in` Kafka event carrying the freshly minted session. |
| `userAutoAvatarScript` | [`MScript`](./MScript.brief.md) | no | `` "`https://gravatar.com/avatar/${LIB.common.md5(this.email ??… `` |  | An MScript expression that generates a default avatar for the user. |
| `userGroupAutoAvatarScript` | [`MScript`](./MScript.brief.md) | no | `` "`https://gravatar.com/avatar/${LIB.common.md5(this.groupNam… `` |  | An MScript expression that generates a default avatar for the user group. |

## Constraints

`INVALID_ENUM_VALUE`, `VALUE_OUT_OF_RANGE`, `DUPLICATE_ASSET_NAME`, `ARCHIVED_IDENTIFIER_HOLD_DAYS_IGNORED`, `AUTH_REGISTRATION_EXCLUDED_PROPERTY_NOT_FOUND`, `AUTH_REGISTRATION_EXCLUDED_PROPERTY_UNSATISFIABLE`, `LOGIN_BLOCKED_ALL_VALUES`, `LOGIN_BLOCKED_PROPERTY_NOT_FOUND`, `LOGIN_BLOCKED_PROPERTY_REQUIRED`, `LOGIN_BLOCKED_VALUE_NOT_IN_ENUM`, `LOGIN_BLOCKED_VALUES_REQUIRED`, `SUPERADMIN_BOOTSTRAP_UNVERIFIED`, `SUPERADMIN_DATA_RESERVED_KEY`, `SUPERADMIN_IDENTIFIER_AUTOFIX`, `SUPERADMIN_IDENTIFIER_MISMATCH`, `SUPERADMIN_PASSWORD_IS_DEFAULT`, `SUPERADMIN_PASSWORD_MISSING`, `SYSTEM_MANAGED_USER_PROPERTY_ALSO_REGISTRATION_EXCLUDED`, `SYSTEM_MANAGED_USER_PROPERTY_IS_LOGIN_GATE`, `SYSTEM_MANAGED_USER_PROPERTY_NOT_FOUND`, `SYSTEM_MANAGED_USER_PROPERTY_UNCREATABLE`

Messages and fixes: the full page.
