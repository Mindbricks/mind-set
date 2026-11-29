---
title: UNDEFINED_BUCKET_GATE_ROLE
code: UNDEFINED_BUCKET_GATE_ROLE
severity: warning
summary: a bucket authorization role list names a role that is not defined
---

# `UNDEFINED_BUCKET_GATE_ROLE`

Severity: **warning**. A bucket authorization role list names a role that is not defined.

## What it means

One of the four role lists of a bucket (`readCheckRoles`, `readAbsoluteRoles`, `writeCheckRoles`,
`writeAbsoluteRoles` under `bucketAuthorization`) names a role that is not a system role, a role of
`roleItems` or a `customRoleLookups` name. An undefined role admits no matching session. It applies to
database, remote and native buckets. See [Bucket providers](../../providers/bucket.md).

It is a **warning** per undefined name. It becomes an **error** when the access mode is `roles`, every
name of the check list is undefined and the absolute list names no defined role: the bucket then
admits no defined-role session at all. A membership access level is not a session role.

## How to fix

- Declare the role (in the roles of the authentication chapter, or as a custom role lookup).
- Or correct the name to a defined role.

## When it may stay

When the validation runs on a **fragment** of one service: the roles are declared by the authentication
chapter, which the fragment does not carry, so every role looks undefined. A validator that knows it
judges a fragment may answer the code as not checked instead; giving it the project's settings and
authentication with the fragment judges the roles again. Otherwise validate the whole
blueprint before deciding. On a whole blueprint, a role that is defined later by a step you have not
run yet can be kept for that step only; a ledger line names that step.

See also the [index of validator codes](./index.md) and [Rules the validator enforces](../validator-rules.md).
