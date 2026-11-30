# Project settings, page 3: the hold rule, order of work

One section page of the project settings guide. The card [`../project-settings.md`](../project-settings.md) holds the steps and one line
per rule (ids `PS3.<k>` for this page); this page holds the full text. Read it when a step or a
rule of the card sends you here, once per run. "Section N" in the text names a section of the
former single file (`project-settings.md`); the card's section table says which page holds it.

## 4. The hold rule

**Authoring of the services does not start until every provider family the specs refer to
exists in the blueprint.** Patterns that refer to a provider validate against the entries:
a `checkout` or `subscription` block against `paymentProviders`, a remote bucket against
`bucketProviders`, an AI agent against `aiProviders`, notification wiring against
`notificationProviders` and `mailAccounts`. A service written before its providers exist
buys a wave of validation errors that all mean "the provider step is unfinished".

Before you release the service lane, check every family that **any** design document needs
(authentication verification mails need an email provider; the service specs' payment,
bucket and AI needs; the notification definitions' channels) against the blueprint. A
family that is needed but unbound (a dropped bullet the specs still reference, a name that
resolves to nothing) goes to the user **before** authoring starts, with the option to
proceed knowing which patterns will fail validation.

## 5. Order of work inside this block

1. Settings (section 2): one small write each, validated, then the next.
2. Providers (section 3): one write per family.
3. The hold check (section 4).
4. Completeness and hand-back (section 6).
