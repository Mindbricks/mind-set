# ObjectSettings (brief)

**Level:** `chapter` · **Family:** [ObjectSettings](../ontology/families.md#objectsettings) (domain `DataObject`)

Full page: [ObjectSettings.md](./ObjectSettings.md) · Ontology: [ObjectSettings in Part 1](../ontology/ObjectSettings.md)

Configuration settings that govern the behavior, access control, and optimization strategies of a data object.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `basicSettings` | [`ObjectBasicSettings`](./ObjectBasicSettings.brief.md) | yes |  |  | Core definitions of the data object such as its name, label, and description. |
| `authorization` | [`ObjectAuthorization`](./ObjectAuthorization.brief.md) | no |  |  | Rules and permissions that control access to this data object. |
| `redisEntityCacheSettings` | [`RedisEntityCacheSettings`](./RedisEntityCacheSettings.brief.md) | no |  |  | Configuration for enabling Redis-based entity-level caching. |
| `compositeIndexSettings` | [`CompositeIndex`](./CompositeIndex.brief.md)[] | no |  |  | Defines one or more composite indexes to ensure uniqueness across multiple fields and improve the efficiency of compound queries. |
| `checkout` | [`Checkout`](./Checkout.brief.md) | no |  |  | Provider-neutral one-time-payment activation for this data object. |
| `subscription` | [`Subscription`](./Subscription.brief.md) | no |  |  | Provider-neutral subscription activation for this data object. |
| `marketplace` | [`Marketplace`](./Marketplace.brief.md) | no |  |  | Provider-neutral marketplace activation for this data object. |
| `invoicing` | [`Invoicing`](./Invoicing.brief.md) | no |  |  | Provider-neutral accounts-receivable invoicing activation for this data object. |
| `fiscalization` | [`Fiscalization`](./Fiscalization.brief.md) | no |  |  | Regulatory fiscalization activation for this data object. |
| `membershipSettings` | [`MembershipSettings`](./MembershipSettings.brief.md) | no |  |  | Settings to enable access control for this object through an external membership relationship. |
| `ledgerSettings` | [`LedgerSettings`](./LedgerSettings.brief.md) | no |  |  | Append-only-ledger activation for this data object. |
| `graphProjection` | [`GraphProjection`](./GraphProjection.brief.md) | no |  |  | Opt-in graph-database projection for this DataObject (docs/ADR-graph-database-layer.md §3/§4b). |
| `enterpriseProjection` | [`EnterpriseProjection`](./EnterpriseProjection.brief.md) | no |  |  | Opt-in projection of this DataObject onto an EnterpriseObject declared in enterpriseHub. |
| `geoSettings` | [`ObjectGeoSettings`](./ObjectGeoSettings.brief.md) | no |  |  | Settings for the generated /geo REST surface of this data object's geo-typed properties (GeoPoint, GeoRoute, GeoArea). |
| `objectModeration` | [`ObjectModeration`](./ObjectModeration.brief.md) | no |  |  | Content moderation for this data object's writes. |
| `visitTracking` | [`VisitTracking`](./VisitTracking.brief.md) | no |  |  | Object visits, the object-level SINK of the visits pattern (docs/ADR-object-visits-pattern.md). |
| `recommendationSettings` | [`RecommendationSettings`](./RecommendationSettings.brief.md) | no |  |  | Recommendation lists of this object as the ITEM being recommended (docs/ADR-recommendation-engine.md). |
| `defaultChoice` | [`DefaultChoice`](./DefaultChoice.brief.md) | no |  |  | A DEFAULT row of this object (pattern DefaultChoice): a default address, a default saved card, a default shipping company. |

## Constraints

`REQUIRED_FIELD_MISSING`, `DUPLICATE_ASSET_NAME`

Messages and fixes: the full page.

Example, migration and notes: the full page.
