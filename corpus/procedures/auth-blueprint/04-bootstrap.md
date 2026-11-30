# Auth module authoring, page 4: bootstrap ownership, imports, recovery

One section page of the auth module procedure. The card [`../auth-blueprint.md`](../auth-blueprint.md) holds the steps and one line
per rule (ids `AB4.<k>` for this page); this page holds the full text. Read it when a step or a
rule of the card sends you here, once per run. "Section N" in the text names a section of the
former single file; the card's section table says which page holds it.

## 4. Destination bootstrap ownership, imports and recovery

The blueprint carries the destination project's bootstrap pair at
`authentication/loginDefinition/userSettings.superAdminIdentifier` and
`.superAdminPassword`. Set both once, when the blueprint is created (keep an
explicit identifier the owner chose; generate a password when none is given);
later edits must leave them in place.

**Ordinary authoring uses narrow merges** that omit bootstrap fields.
Omission preserves them only if they already exist and are not explicitly
nulled. A full `authentication`, `loginDefinition`, userSettings section or
root replacement can remove the destination pair. The server does not
automatically preserve it during an import. A missing, blank or
redacted-placeholder password is the validation ERROR
`SUPERADMIN_PASSWORD_MISSING` (#6759): root, `loginDefinition` and
`userSettings` replacements that drop it are refused. An `authentication`
replacement may persist with that validation error; strict auth build
refuses the invalid blueprint, including an already-stored gap. Without it the
build would seed the public schema default `superadmin`; only a password
present in the blueprint is a credential the owner holds.

For a sanctioned import:

1. Take the normal restore point and current version. Sanitize the source
   design so it contains no source bootstrap pair or provider secrets.
2. Prefer narrow destination merges that leave bootstrap fields untouched.
   If replacement is required, an authorized private destination-only
   process must read the destination pair narrowly, retain it in the final
   replacement payload and write it in one edit. Keep those values
   out of transcripts, briefs, generic args files and tracked artifacts.
3. Re-read privately and report only field-presence and unchanged/agreement
   booleans. On version conflict, re-read and reconcile; do not reuse stale
   credential-bearing payloads. Never copy the source project's pair.

A missing **raw** identifier means bootstrap ownership is **unverified**
(warning `SUPERADMIN_BOOTSTRAP_UNVERIFIED`), not necessarily unusable: the
typed default or an effective `SUPER_ADMIN_IDENTIFIER` can legitimately
supply it. Design validation cannot establish injected env or existing
account state. A missing raw **password** is different: it is the
`SUPERADMIN_PASSWORD_MISSING` error above, and the remedy needs the owner's
value (or the owner's authorization for a new private one, below).

For a **never-seeded new destination**, creating an explicit private pair
requires specific owner authorization and an approved private setup process
as a prerequisite. Project creation/import authorization does not grant a
silent administrator reset. If that prerequisite is missing, report the
unverified slice and continue independent work. Once authorized, the process
can merge destination-only fields using the ordinary versioned write tools
and verify presence/agreement without exposing values. This guide grants
no such authorization and ships no automatic secret-delivery helper.

Distinguish raw blueprint, hydrated defaults, generated seed/env files and
the **effective** preview/container or stage/production injected env. .NET
preserves nonempty process env while applying its file layers; do not assume
one empty-env precedence rule for all targets. Inspect only authorized
secret-free presence/source facts when resolving disagreement.

The auth bootstrap seed is **insert-only**: changing blueprint/env values
does not rotate the password or identifier of an existing seeded account.
For an existing account, use the application's supported password/identity
administration flow under its authorization. Never delete/reseed the account
or mutate its database to make a test login work.
