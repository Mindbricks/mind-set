---
title: CONTENT_ENGAGEMENT_LANGUAGE_UNSUPPORTED
code: CONTENT_ENGAGEMENT_LANGUAGE_UNSUPPORTED
severity: error
summary: the content engagement preset is set on a language that does not record read visits yet
---

# `CONTENT_ENGAGEMENT_LANGUAGE_UNSUPPORTED`

## What it means

A ContentModel sets `routingSettings.engagement: true` in a service whose
language does not generate the preset yet. The preset turns on visit tracking
for the model's content object and makes the slug GET record a
frontend-confirmed `read` visit. Only the nodejs content router records that
visit and serves its confirm route today. On another language the service
would create the visit history table and never write it.

## How to fix

Remove `routingSettings.engagement` from the model, or generate the service in
nodejs until the content router of your language is ported.

## When it may stay

Resolve this error before generating the service.
