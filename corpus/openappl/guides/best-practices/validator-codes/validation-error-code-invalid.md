---
title: VALIDATION_ERROR_CODE_INVALID
code: VALIDATION_ERROR_CODE_INVALID
severity: error
summary: a validation action's errorCode is not an UPPER_SNAKE code of at most 64 characters
---

# `VALIDATION_ERROR_CODE_INVALID`

Severity: **error**. A validation action's `errorCode` is not an UPPER_SNAKE code of at most 64 characters.

<!-- Emitted from: `src/patterns/custom/ValidationAction.ts`. Sample message: errorCode " -->

## What it means

`errorCode` on a `ValidationAction` is the machine code of the refusal: when the live check fails, the
error body carries it in its `errorCode` member, and a client compares it as a constant to tell one
refusal from another. The value set here is not such a code: it contains lower-case letters, spaces,
punctuation or a leading digit, or it is longer than 64 characters (often a sentence written into the
code slot). See [ValidationAction](../../actions/validation-action.md).

## How to fix

- Write the code in UPPER_SNAKE: an uppercase letter followed by uppercase letters, digits and
  underscores (`^[A-Z][A-Z0-9_]*$`), at most 64 characters, e.g. `OUT_OF_DATA_SCOPE` or
  `NOT_A_PICK_FACE`.
- Move the human sentence to `errorMessage` (or compute it with `errorMessageScript`).
- To answer the default code of the status (`BAD_REQUEST`, `FORBIDDEN`, `VALIDATION_ERROR`, ...),
  remove `errorCode`.

## When it may stay

Never: it is an error, so the validator refuses the blueprint until the code is fixed or removed.

See also the [index of validator codes](./index.md) and [Rules the validator enforces](../validator-rules.md).
