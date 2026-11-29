# LoginThrottleSettings

**Level:** `subsection` · **Family:** [LoginDefinition](./families.md#logindefinition) (domain `ProjectAuthentication`)

**Specification:** [LoginThrottleSettings in Part 2](../spec/LoginThrottleSettings.md)

The limits of the password-login throttle (`authentication.loginDefinition.userSettings.loginThrottle`). Every field has a default, so an absent block, an empty block and a block that names only one limit all leave the throttle ON with the remaining defaults. A counter counts failed logins inside a fixed window of `windowSeconds` that starts at its first failure; while it is over its limit every login it covers answers 429 with `Retry-After`.

## Contained in

- [LoginDefUserSettings](./LoginDefUserSettings.md) as `loginThrottle`

## Contains

No other pattern: every property is a value or a reference.

## References

None: no property names another pattern instance.

## Referenced by

No property of another pattern names this pattern.
