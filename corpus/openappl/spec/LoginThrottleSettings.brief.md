# LoginThrottleSettings (brief)

**Level:** `subsection` · **Family:** [LoginDefinition](../ontology/families.md#logindefinition) (domain `ProjectAuthentication`)

Full page: [LoginThrottleSettings.md](./LoginThrottleSettings.md) · Ontology: [LoginThrottleSettings in Part 1](../ontology/LoginThrottleSettings.md)

The limits of the password-login throttle (`authentication.loginDefinition.userSettings.loginThrottle`).

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `enabled` | `Boolean` | no | `true` |  | Master switch. |
| `maxFailuresPerAccount` | `Integer` | no | `10` |  | Failed logins allowed for ONE account, from any IP, inside the window; the next login of that account answers 429 until the window passes. |
| `maxFailuresPerAccountIp` | `Integer` | no | `5` |  | Failed logins allowed for one account from ONE client IP inside the window (default 5). |
| `windowSeconds` | `Integer` | no | `900` |  | The counting window in seconds (default 900, 15 minutes). |
| `perIpEnabled` | `Boolean` | no | `false` |  | Also count failed logins per client IP alone, across all accounts (password spraying). |
| `maxFailuresPerIp` | `Integer` | no | `50` |  | Failed logins allowed from one client IP, across all accounts, inside the window (default 50). |

## Constraints

`VALUE_OUT_OF_RANGE`

Messages and fixes: the full page.
