---
title: BUCKET_OWNER_RELATION_NAME_RESERVED
code: BUCKET_OWNER_RELATION_NAME_RESERVED
severity: error
summary: a bucket owner relation uses a name reserved for uploads
---

# `BUCKET_OWNER_RELATION_NAME_RESERVED`

## What it means

A RemoteBucket or NativeBucket uses an owner relation name that matches a
built-in upload response field or a field written to the bucket's file record.
Optional upload fields also reserve their names so the relation works when
that option is enabled.

## How to fix

Set `ownerDataObject.configuration.relationProperty` to a distinct name such as
`ticketId`. Set it explicitly if the default `<dataObjectName>Id` collides.
Update clients that send or read the old relation field.

## When it may stay

Resolve this error before generating the service.
