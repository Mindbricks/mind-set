# LoginThrottleSettings

**Level:** `subsection` · **Family:** [LoginDefinition](../ontology/families.md#logindefinition) (domain `ProjectAuthentication`)

**Ontology:** [LoginThrottleSettings in Part 1](../ontology/LoginThrottleSettings.md)

The limits of the password-login throttle (`authentication.loginDefinition.userSettings.loginThrottle`). Every field has a default, so an absent block, an empty block and a block that names only one limit all leave the throttle ON with the remaining defaults. A counter counts failed logins inside a fixed window of `windowSeconds` that starts at its first failure; while it is over its limit every login it covers answers 429 with `Retry-After`.

## Properties

| Name | Type | Required | Default | Allowed values | Details | Description |
| --- | --- | --- | --- | --- | --- | --- |
| `enabled` | `Boolean` | no | `true` |  |  | Master switch. True (the default) counts failed logins and refuses a login over a limit; false switches the throttle off entirely (nothing is counted, nothing is refused). |
| `maxFailuresPerAccount` | `Integer` | no | `10` |  | min 1 | Failed logins allowed for ONE account, from any IP, inside the window; the next login of that account answers 429 until the window passes. Generous on purpose (default 10): anyone who knows an identifier can fill this counter from many addresses, which locks the real user out too, so the tight limit is `maxFailuresPerAccountIp`. |
| `maxFailuresPerAccountIp` | `Integer` | no | `5` |  | min 1 | Failed logins allowed for one account from ONE client IP inside the window (default 5). The tight limit: it stops a guesser at one address without locking the account for its owner elsewhere. |
| `windowSeconds` | `Integer` | no | `900` |  | min 1 | The counting window in seconds (default 900, 15 minutes). A counter starts at its first failed login and expires when the window ends; the `Retry-After` of a 429 is the time the counter has left. |
| `perIpEnabled` | `Boolean` | no | `false` |  |  | Also count failed logins per client IP alone, across all accounts (password spraying). False by default: the service knows the client IP only as far as it trusts the forwarding headers of its proxy, and behind a load balancer or a NAT many users share one IP, so this counter can refuse logins of unrelated users. Turn it on only where the client IP is reliable. |
| `maxFailuresPerIp` | `Integer` | no | `50` |  | min 1 | Failed logins allowed from one client IP, across all accounts, inside the window (default 50). Read only when `perIpEnabled` is true. |

## Constraints

Property rules:

- `maxFailuresPerAccount` must be at least 1. (`VALUE_OUT_OF_RANGE`)
- `maxFailuresPerAccountIp` must be at least 1. (`VALUE_OUT_OF_RANGE`)
- `windowSeconds` must be at least 1. (`VALUE_OUT_OF_RANGE`)
- `maxFailuresPerIp` must be at least 1. (`VALUE_OUT_OF_RANGE`)
