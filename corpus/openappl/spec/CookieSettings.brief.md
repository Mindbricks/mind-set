# CookieSettings (brief)

**Level:** `section` · **Family:** [AuthBasics](../ontology/families.md#authbasics) (domain `ProjectAuthentication`)

Full page: [CookieSettings.md](./CookieSettings.md) · Ontology: [CookieSettings in Part 1](../ontology/CookieSettings.md)

Arranges the allow-list for the session cookie.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `allowedDomains` | `String`[] | no |  |  | The hosts allowed to receive the session cookie, each given either as a base domain (xapp.com - the cookie is then shared across all of its subdomains |

## Constraints

`INVALID_NO_SPACE`

Messages and fixes: the full page.
