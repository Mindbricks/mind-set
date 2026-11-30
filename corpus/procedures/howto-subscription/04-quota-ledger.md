# How-to: a recurring pass, page 4: quota and the ledger

One section page of the subscription how-to. The card [`../howto-subscription.md`](../howto-subscription.md) holds the steps and one line
per rule (ids `HS4.<k>` for this page); this page holds the full text. Read it when a step or a
rule of the card sends you here, once per run. "Section N" in the text names a section of the
former single file; the card's section table says which page holds it.

## 6. Quota and the ledger

A quota is a `ledgerSettings` balance on the owner (`LedgerConfig`,
`patterns-catalog.md`: never hand-build one). The five mutating roster
APIs (`earn`, `consume`, `reserve`, `commitReservation`,
`releaseReservation`) are INTERNAL-CALL ONLY by default (`rest: false`): you
reach them from hooks and wrapper APIs as `API.earn<Ledger>({...})`, not
over HTTP. Do not flip a mutation to `rest: true` to "make it reachable":
it is a mint/burn surface and raises `LEDGER_REST_MUTATION_UNGATED` without
`checkRoles`. A member spends through a wrapper API that resolves the owner
from the session and calls the internal API with explicit parameters.

On nodejs and rust, a wrapper (and, on nodejs, a hook) that has a caller
session and calls a ledger API on a tenant-scoped owner object must pass it as the optional
second argument: `await API.<name>(params, { session: this.session })`. This carries
the caller's tenant; `ownerId` and operation inputs remain explicit.
Omitting the argument leaves the session null and preserves the existing
asSystem behavior, with no inheritance through AsyncLocalStorage or the
running manager. Role and ownership gates remain bypassed even when a
session is supplied, so the wrapper must enforce the caller's access.
Provider webhook hooks with no session keep their explicit-param calls.
Other language targets retain the sessionless signature.

- `idempotencyKey` is REQUIRED on `earn`, `consume`, `reserve`; a replay
  returns the original result with `alreadyProcessed: true`, never a 409.
- **Zeroing an allowance** (period end, cancel, plan change) is a `consume`
  of the remaining balance, with a key derived from the period. `adjust` is
  an operator correction and is OFF by default (`emit: false`); enable it
  deliberately (`generatedApis.adjust.emit: true`) and, if you also bind it
  to REST, name a role in `checkRoles`. It is not the lapse mechanism.
  A lane that probes `adjust` on a default ledger gets 404: it was never
  emitted.
- Expiry of unused lots is the ledger's own `expiry` section, not a
  subscription concern: decide whether an allowance rolls over (lots with
  no expiry) or lapses (period-length expiry) in the spec's terms.
