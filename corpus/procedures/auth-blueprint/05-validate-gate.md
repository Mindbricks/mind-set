# Auth module authoring, page 5: validate, build, gate

One section page of the auth module procedure. The card [`../auth-blueprint.md`](../auth-blueprint.md) holds the steps and one line
per rule (ids `AB5.<k>` for this page); this page holds the full text. Read it when a step or a
rule of the card sends you here, once per run. "Section N" in the text names a section of the
former single file; the card's section table says which page holds it.

## 5. Validate, build, gate

1. Validate the module (`mindset validate blueprint.json`, then an OpenAPPL
   validation tool or compiler when one is available) and drive
   `authentication` to zero errors; judge warnings deliberately.
2. Phase 3 must not start before the `authentication` module validates
   clean; building the system service **`auth`** and checking its health
   happen on the hosting platform, outside this procedure.
3. **Machine completeness gate:** list the spec's inventory (tenancy
   decision, login identifier, name type, every custom role, every social
   login provider entry, every verification flag, every custom user/tenant property,
   every custom API) and diff it against the live state
   (`authentication` in `blueprint.json`, plus
   `projectSettings/socialLoginProvidersSettings` for the
   social login entries). Every spec item must exist; every
   extra must be intentional. Report the diff explicitly — completeness is
   proven, not claimed.
4. Report: sections written, validation status, role-mapping decisions
   (which spec personas mapped to built-ins and why), reserved-name items
   dropped from the spec, and deviations recorded.
