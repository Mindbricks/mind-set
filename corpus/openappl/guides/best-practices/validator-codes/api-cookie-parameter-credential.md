---
title: API_COOKIE_PARAMETER_CREDENTIAL
code: API_COOKIE_PARAMETER_CREDENTIAL
severity: error
summary: a cookie-located request parameter reads the session cookie or a sign-in flow correlation cookie
---

# `API_COOKIE_PARAMETER_CREDENTIAL`

Severity: **error**. A cookie-located request parameter reads the session cookie or a sign-in flow correlation cookie.

<!-- Emitted from: `src/patterns/custom/BusinessApiParameter.ts`. Sample message: Cookie parameter "tok" reads the cookie "demo-access-token", which is a session or sign-in flow credential -->

## What it means

A Business API parameter with `httpLocation: "cookie"` is read from the cookie named by its
`dataPath` (else its `name`). The parameter names a cookie that carries a credential: the session
cookie in any spelling the runtime reads a session from (`access-token`, `<codename>-access-token`,
its tenant-suffixed form, the `__Host-` form an https deployment writes, `accessToken`, `token`,
`<codename>-test-token`), or an OAuth / mailbox-connect correlation cookie
(`mbx-oauth-<provider>-correlation`, `mbx-mailbox-connect`). The session cookie is HttpOnly so that
scripts on the page cannot read it. Copied into `this.<name>`, the token can reach a response
property, an `addToResponse`, an event or a forwarded call, and from there any script on the page,
which turns a cross-site scripting bug into a stolen session.

The same finding covers a parameter with `httpLocation: "request"`, whose `dataPath` is read off the
express request object: `cookies` (the whole cookie bag), `cookies.<credential name>`,
`headers.cookie` (the raw Cookie header, header name in any case), and the `headers` or
`rawHeaders` bags that carry it.

## How to fix

- To know who the caller is, read `this.session` (`this.session.userId`, `this.session.tenantId`):
  the framework has already verified the token.
- To read an ordinary cookie, name that cookie (`locale`, `theme`).
- Otherwise remove the parameter.

## When it may stay

It may not. A configured `SESSION_TOKEN_NAME` that matches none of these spellings is deploy-time
configuration the validator cannot see; do not name it in a cookie parameter either.

See also the [index of validator codes](./index.md) and [Rules the validator enforces](../validator-rules.md).
