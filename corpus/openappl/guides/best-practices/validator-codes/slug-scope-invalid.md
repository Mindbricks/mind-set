---
title: SLUG_SCOPE_INVALID
code: SLUG_SCOPE_INVALID
severity: error
summary: the scope of a slugSettings property does not fit the object
---

# `SLUG_SCOPE_INVALID`

Severity: **error**. The scope of a slugSettings property does not fit the object.

## What it means

`slugSettings.scope` says where a slug is unique: `global` (the whole table), `tenant` (per tenant)
or `parent` (per value of `parentProperty`, for example per publisher). Left null it is `tenant` on a
tenant-level object and `global` otherwise. The unique index `<property>SlugUnique` the framework adds
is built from it. The finding names the reason:

- `tenant` on an object that is not tenant-level (or a project that is not multi-tenant);
- `global` on a tenant-level object, whose unique indexes are always widened with the tenant column,
  so a table-wide slug cannot be enforced;
- `parent` without a `parentProperty`, with the slug itself as the parent, or with a name that is not
  a property of the object.

See [Slugs for data objects](../../cookbook/slugs-for-data-objects.md).

## How to fix

- Leave `scope` null for the default, or pick the scope the object can enforce.
- For `parent`, set `parentProperty` to the property that names the parent record.

## When it may stay

Never: the index would not match the uniqueness the scope promises.

See also the [index of validator codes](./index.md) and [Rules the validator enforces](../validator-rules.md).
