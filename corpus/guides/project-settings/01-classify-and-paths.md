# Project settings, page 1: classify, document fields to blueprint paths

One section page of the project settings guide. The card [`../project-settings.md`](../project-settings.md) holds the steps and one line
per rule (ids `PS1.<k>` for this page); this page holds the full text. Read it when a step or a
rule of the card sends you here, once per run. "Section N" in the text names a section of the
former single file (`project-settings.md`); the card's section table says which page holds it.

## 1. Classify before you write

Someone else may already have edited the blueprint: another author, an earlier session, a
session that stopped between two writes, a second machine, a script that applied part of
the settings. Nothing in the file says so. Before you author a family, **read** what is
there (the narrowest path that answers: `projectSettings`, and the role settings under
`authentication.accessControl`) and put each family the spec requires in exactly one
class:

| Class | What it means | What you do |
|---|---|---|
| ABSENT | nothing is there | author it |
| PRESENT, matching the spec | someone already applied what this spec asks for | **adopt** it: write nothing, and report it as "adopted, not authored" |
| PRESENT, diverging | something is there and it is not what the spec says | **stop**. Show the user both shapes side by side and let them decide. Never merge over it |

Why a rule and not a habit: in a measured delivery a part of the settings (both provider
families, but not the roles or the tenancy) had been applied by another writer with no
marker anywhere. The two shapes happened to be identical, which is the worst kind of near
miss: the collision never ran, and the next project's shapes will differ. A write that
happens to produce the same bytes is still a write nobody can tell apart later.

Adoption is not approval. Report **what** you adopted and that you did not author it:
pre-applied state is a signal about the project, not only about this step.

A read of the `authentication` chapter carries the seeded super-admin password. Read the
narrowest path you need, and never copy the chapter (or the whole blueprint) into a note,
a log or a design document. See [Secrets in a blueprint](../../openappl/guides/blueprint/secrets.md).

## 2. From the design document to blueprint paths

Not every field of `project-basic-setup` is a blueprint field. Three of the five flags
gate later **steps** and stay in the document.

| Document field | Blueprint target | Note |
|---|---|---|
| `hasAuthentication` | `projectSettings.basicSettings.hasAuthentication` | |
| `## Project Description` | `projectSettings.basicSettings.description` | write it when the document's description is better than the stored one |
| `tenancyModel: multi` | `authentication.loginDefinition.tenantSettings`: `{ "useMultiTenantFeature": true, "configuration": { "tenantName": ... } }` | set the model **and** `tenantName` in the same write: `tenantName` is required whenever the model is on (`AUTH_TENANT_NAME_REQUIRED`). It is the designer's own word for the groups (the interview's tenancy fact, for example `neighborhood`), lower-first. The rest of the tenant configuration belongs to the authentication spec |
| `tenancyModel: single` | nothing: `useMultiTenantFeature` stays false or absent | verify by reading |
| `## Primary Roles` | `authentication.accessControl.roleSettings`: `{ "rbacIsActive": true, "configuration": { "roleItems": [...] } }` | **custom roles only**. The built-in roles (single tenant: `superAdmin`, `admin`, `user`; multi tenant: `superAdmin`, `saasAdmin`, `tenantAdmin`, `tenantOwner`, `tenantUser`, `saasUser`) are system-defined and never authored. `- (none)` means no write |
| `hasNotifications`, `hasBff`, `hasAgentHub` | **not blueprint fields** | step gates: they decide whether the notification wiring, `bffService` and `agentHub` are authored later (see [Delivery discipline](../delivery.md)) |
| `expectedTraffic` | **not a blueprint field** | a design-time budget; record it in the report and write nothing |

Merge, never replace. `projectSettings` and `authentication` carry compiler-stamped and
seeded content (the super-admin identity, defaults). Editing them wholesale destroys it, so
change the named members in place and leave the rest as it is. An array you write whole
**replaces** the array that is there: a provider family written as a complete array over a
family someone else authored is a blind overwrite (section 1).
