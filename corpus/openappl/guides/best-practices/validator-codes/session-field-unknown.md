---
title: SESSION_FIELD_UNKNOWN
code: SESSION_FIELD_UNKNOWN
severity: warning
summary: a script reads this.session.<field> that no session carries
---

# `SESSION_FIELD_UNKNOWN`

Severity: **warning**. A script reads this.session.<field> that no session carries.

## What it means

An MScript reads `this.session.<field>`, but the field is neither a framework-stamped session field,
nor a built-in of the auth user record, nor the tenant id field, nor a custom user property of the
authentication chapter (`authentication.userProperties`). At runtime the read is `undefined`.

For a tenant-shaped name the message names the tenant field that does exist.

## How to fix

- Fix the spelling to the real session field.
- Declare the field as a custom user property under `authentication.userProperties` when it is a
  property of the user that the session should carry.
- A value that is not about the user belongs in a request parameter, not in the session.

## When it may stay

When the validation runs on a **fragment** of one service: the authentication chapter may be out of
view, so a custom user property can look unknown. A validator that knows it judges a fragment may
answer the code as not checked instead, and judges it again when it is given the authentication
chapter with the fragment. Validate the whole blueprint before deciding. On a whole
blueprint the warning is almost always a real defect.

See also the [index of validator codes](./index.md) and [Rules the validator enforces](../validator-rules.md).
