---
title: CUSTOM_VARIABLE_SECRET_SHAPED_PLAIN
code: CUSTOM_VARIABLE_SECRET_SHAPED_PLAIN
severity: warning
summary: a custom variable has a secret-shaped name but says secret: false
---

# `CUSTOM_VARIABLE_SECRET_SHAPED_PLAIN`

Severity: **warning**. A custom variable has a secret-shaped name but says secret: false.

## What it means

A `customVariables` entry (project or service) is named like a credential (a segment such as `TOKEN`,
`SECRET`, `KEY`, `APIKEY`, `PASSWORD`, `PRIVATE`, `CREDENTIAL`, or a plural of one) and sets
`secret: false`. Its value is then written in plaintext into every committed env file. Leave
`secret` unset and a secret-shaped name is a secret automatically. See
[Secrets](../../blueprint/secrets.md).

## How to fix

- Remove `secret: false` (or set it to `true`) when the value is a credential.
- Or rename the variable when it is not a credential.

## When it may stay

When the value is safe to commit and the name is shaped like a secret by accident (a public key, a
publishable identifier, a feature key that is not confidential). A ledger line says what the value is
and why it is public.

See also the [index of validator codes](./index.md) and [Rules the validator enforces](../validator-rules.md).
