---
title: CLAMAV_SCANNER_CONFLICT
code: CLAMAV_SCANNER_CONFLICT
severity: error
summary: clamAvSettings.scanner is platform while the deprecated useClamAv is true
---

# `CLAMAV_SCANNER_CONFLICT`

Severity: **error**. clamAvSettings.scanner is platform while the deprecated useClamAv is true.

## What it means

`projectSettings.clamAvSettings.scanner` chooses which virus scanner checks the files of every bucket
with `virusScan` on: `platform` (the hosting platform's REST scanner, the default) or `custom` (your own
ClamAV, described by `clamAvSettings.configuration`). The older boolean `useClamAv` is kept as a
deprecated alias where `true` means `custom`.

A project that says `scanner: 'platform'` and `useClamAv: true` asks for both scanners at once. The
validator does not guess which one was meant, because guessing wrong would send uploads to a scanner
the designer did not choose.

## How to fix

- To scan with the hosting platform's scanner, remove `useClamAv` (or set it to `false`).
- To scan with your own ClamAV, set `scanner: 'custom'` and keep the `configuration` block.

New projects should set `scanner` only; `useClamAv` is read for older projects.

## When it may stay

Never: the project does not build until the two fields agree.

See also the [index of validator codes](./index.md) and [Rules the validator enforces](../validator-rules.md).
