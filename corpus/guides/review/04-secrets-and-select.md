# Review, page 4: secrets, select clauses

One section page of the review checklist. The card [`../review.md`](../review.md) holds the steps and one line
per rule (ids `RV4.<k>` for this page); this page holds the full text. Read it when a step or a
rule of the card sends you here, once per run. "Section N" in the text names a section of the
former single file (`review.md`); the card's section table says which page holds it.

## 6. Secrets

**Check.**

- Every credential value in the blueprint (provider keys, client secrets, webhook
  secrets, tokens, passwords of external systems) is a **reference**, never the value: an
  environment reference such as `"$ENV:STRIPE_SECRET_KEY"` (recommended in a committed
  blueprint) or the `"ENTER_CREDENTIAL"` placeholder with `"secret": true` while the value
  is not provided yet. The two forms and how they relate are in
  [Secrets in a blueprint](../../openappl/guides/blueprint/secrets.md). The fields that hold
  credentials are marked `"secret": true` in the provider catalogue of `openappl.json`.
- A custom variable with a secret-shaped name is not marked as plain.
- Library code does not read secret environment variables directly.
- The seeded super-admin password is not a real password. It is readable by everyone who
  reads the blueprint, so it is either an environment reference (`"$ENV:SUPERADMIN_PASSWORD"`)
  or a placeholder that the administrator changes on first login
  (`"change-me-on-first-login"`), and never the well-known default.
- Properties that hold secrets are marked `basicSettings.hashed` or `isSecret`, and are
  not added back to responses, joins or filters.

**Why.** A blueprint is stored, exported, reviewed and published. A literal secret in it
is a leaked secret. The compiler keeps secrets out of generated code and makes each one
configurable through the environment (Part 3, chapter 10), but only an environment
reference keeps it out of the blueprint itself.

**Fix.** Replace each literal with `$ENV:<NAME>` and set the variable in the deployment (or
with `ENTER_CREDENTIAL` while no value exists).
Rotate any secret that was ever committed. Read secrets in library code through the
generated configuration, not `process.env.SECRET*`.

| Code | Severity | Rule |
|---|---|---|
| (none) | manual | a literal credential where a reference (`$ENV:` or `ENTER_CREDENTIAL`) belongs (`mindset validate` and `mindset spec-coverage` warn with `secret-literal` on a credential field or a credential-shaped value) |
| `CUSTOM_VARIABLE_SECRET_SHAPED_PLAIN` | warning | a secret-shaped custom variable marked `secret: false` |
| `PROCESS_ENV_SECRET_FORBIDDEN` | error | library code reads `process.env.SECRET*` |
| `SUPERADMIN_PASSWORD_IS_DEFAULT` | warning | the super-admin seed password is the default |
| `SELECT_JOIN_SECRET_COLUMN` | error | a join embeds a secret column of the joined object |
| `RUNTIME_FILTER_SECRET_FIELD` | warning | a list lets callers filter on a secret column |

## 7. Select clauses on owner-checked writes

**Check.** Every update and delete API with `ownershipCheck: true` declares
`query.selectClause.selectProperties`.

**Why.** Without a list, the answer carries the full stored row, including bookkeeping
columns the caller has no use for. The owner sees their own row, but the response shape
then changes whenever the object gains a column.

**Fix.** List the properties the caller needs. The response is then those properties
plus `id` and `_type`; the write, the check and the events keep the full row.

| Code | Severity | Rule |
|---|---|---|
| `OWNERSHIP_WRITE_RESPONSE_UNBOUNDED` | warning | an owner-checked update or delete with no select list |
