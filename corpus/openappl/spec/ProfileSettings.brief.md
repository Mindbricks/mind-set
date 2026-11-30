# ProfileSettings (brief)

**Level:** `section` · **Family:** [ProjectAuthentication](../ontology/families.md#projectauthentication)

Full page: [ProfileSettings.md](./ProfileSettings.md) · Ontology: [ProfileSettings in Part 1](../ontology/ProfileSettings.md)

The project's declaration of a readable user profile — the sanctioned way to show WHO a record belongs to.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `hasPublicProfile` | `Boolean` | no | `true` |  | Master switch for the generated profile route. |
| `loginRequired` | `Boolean` | no | `true` |  | The AUDIENCE of the generated profile route. |
| `publicFields` | `String`[] | no |  |  | Extra properties of the user object to serve on the profile, on top of the always-included display identity (the user object's own name shape — `fullname` |

## Constraints

`PROFILE_NO_DISPLAY_NAME`, `PROFILE_PUBLIC_FIELD_CONFIDENTIAL`, `PROFILE_PUBLIC_FIELD_NOT_CUSTOM`, `PROFILE_PUBLIC_FIELD_NOT_FOUND`

Messages and fixes: the full page.
