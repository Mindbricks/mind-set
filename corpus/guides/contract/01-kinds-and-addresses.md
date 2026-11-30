# Contract, page 1: the three kinds of API, services and addresses

One section page of the contract guide. The card [`../contract.md`](../contract.md) holds the steps and one line
per rule (ids `CT1.<k>` for this page); this page holds the full text. Read it when a step or a
rule of the card sends you here, once per run. "Section N" in the text names a section of the
former single file (`contract.md`); the card's section table says which page holds it.

## 1. The three kinds of API

Every API of a generated service is one of three kinds, and a client sees no others:

| Kind | Where it comes from | Where you read it |
|---|---|---|
| **Declared** | an entry of `Service.businessLogic[]` (or `authentication.businessLogic[]`) | the blueprint |
| **Lowered** | added by a high-level pattern, for example the payment APIs of a checkout order or the user APIs of the authentication section | chapter 12.1, per pattern |
| **Implicit** | a route a property or a setting brings with it (geo routes, bucket routes, payment routes), or an operational route every service has | chapter 12.2 |

Lowered APIs are ordinary business APIs: every rule of sections 2 to 6 applies to them.
Implicit routes have their own contract, listed with their trigger in chapter 12.2 and in
the system-service chapters of Part 3.

## 2. Services and addresses

- `projectSettings.basicSettings.name` and the root `codename` name the project. A service
  is `services[].serviceSettings.serviceBasics.name`.
- The service codename is `<projectCodename>-<serviceName>-service`, lower-cased. Event
  topics and the envelope's `source` use it.
- System services appear when the blueprint turns them on: `auth` with an
  `authentication` section (always first), `notification`, `agentHub`, and `bff` (last)
  with data views.
- The base address of each service comes from the deployment or the hosting platform.
  Every route below is relative to it, and every business route also answers under the
  prefix `/v1`. Keep the base address configurable; never hard-code a host.
