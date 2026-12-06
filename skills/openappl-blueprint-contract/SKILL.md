---
name: openappl-blueprint-contract
description: Read an OpenAPPL blueprint as the contract of the system compiled from it (routes, request and response shapes, errors, events, derived APIs and library surface) to write code around that system, such as a frontend, a client SDK, an integration, tests, or to draft code for a library function or edge controller the blueprint declares. Use openappl-blueprint-authoring for edits to blueprint JSON, and never to hand-write the backend that the compiler generates.
---

# OpenAPPL blueprint as a contract

The compiler turns the blueprint into the backend; your code lives around it (calls its routes,
consumes its events, fills the extension points the blueprint declares). Code against the
blueprint, not against guesses.

The corpus is at `{{CORPUS}}`. Read `{{CORPUS}}/guides/core-rules.md` fully once (rules are cited as
`CR<n>`), then the method `{{CORPUS}}/guides/contract.md` before you derive anything. When `mindset`
is not on the `PATH`, run `npx @mindbricks/mind-set <command>`.

## Not for

- **The backend** (CR10): never services, controllers, database code or consumers that reproduce
  what the blueprint declares. Any compiler proves its output with the conformance suite.
- **The blueprint**: a missing route, field or event is a proposed blueprint change, applied with
  openappl-blueprint-authoring, never with server code.

## Steps

1. **Name the blueprint and the target**: frontend, client SDK, integration, tests, a library
   function or an edge controller.
2. **Inventory the services**: `services[]` and the system services it turns on
   (`authentication`, `notificationService`, `bffService`, `agentHub`), name and codename. The base
   address comes from the deployment; never hard-code a host.
3. **Derive the API contract** of each API you touch (`contract.md`,
   `{{CORPUS}}/openappl/compiler/05-business-apis.md`): method, path, parameters and where each is
   read, login and roles, envelope, paging, error body.
   Start pattern lookups at `{{CORPUS}}/openappl/spec/<Pattern>.brief.md` and follow the full-page
   link for unclear behaviour or validator code details.
4. **Add the derived surface** of each high-level pattern
   (the **At a glance** table in `{{CORPUS}}/openappl/compiler/12-derived-surface.md`, CR7).
   Follow the row's section links when you need more detail.
5. **Derive the events**: topic, envelope, delivery (at least once, duplicates, no ordering).
6. **Write the contract down once** (`contract/<service>.md` or client types), each entry with its
   blueprint path; code from that file.
7. **Write the code.**
   - Frontend and SDK: exactly the declared parameters, the documented envelope, each error by its
     `errorCode`, and section 10 of `contract.md` (no mocked responses, no BFF calls, no typed
     tenant codename, a `(proposed)` exclusion is not the user's word).
   - Tests: assert the contract (status, envelope, error code, event), true for any conformant
     compiler.
   - Library functions and edge controllers are blueprint content: draft here with the portable
     surface (`LIB`, `API`, chapter 12.4) after consulting `{{CORPUS}}/openappl/spec/ServiceLibrary.brief.md`
     and `{{CORPUS}}/openappl/spec/EdgeController.brief.md`, then apply with openappl-blueprint-authoring.
8. **Recheck on change**: re-derive, update the contract file, then the code.

## Done when

- an applied library function or edge controller passes `mindset validate <blueprint-file>`
  (`{{CORPUS}}/guides/validate.md`) and the semantic validator when there is one (CR11, CR12);
- the code ran against a deployment compiled from the same blueprint version;
- an entry marked "To verify" in Part 3 is flagged in the contract file and tested live.
