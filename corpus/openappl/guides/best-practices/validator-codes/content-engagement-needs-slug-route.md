---
title: CONTENT_ENGAGEMENT_NEEDS_SLUG_ROUTE
code: CONTENT_ENGAGEMENT_NEEDS_SLUG_ROUTE
severity: error
summary: the content engagement preset is set on a singleton model, which has no slug route
---

# `CONTENT_ENGAGEMENT_NEEDS_SLUG_ROUTE`

## What it means

A singleton ContentModel sets `routingSettings.engagement: true`. The preset
records a read visit on the slug GET (`/content/{name}/{slug}`). A singleton
model has no slug route: its one record is served at the base path. The preset
would record nothing.

## How to fix

Remove `routingSettings.engagement`, or make the model a collection (remove
`contentBasics.singleton`) so its records are served by slug.

## When it may stay

Resolve this error before generating the service.
