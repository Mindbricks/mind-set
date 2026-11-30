# MarketplaceConfig (brief)

**Level:** `subsection` · **Family:** [ObjectSettings](../ontology/families.md#objectsettings) (domain `DataObject`)

Full page: [MarketplaceConfig.md](./MarketplaceConfig.md) · Ontology: [MarketplaceConfig in Part 1](../ontology/MarketplaceConfig.md)

Configuration for marketplace payouts on a DataObject.

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `providerName` | `String` | no |  |  | Name of the configured PaymentProvider that handles marketplace payouts. |
| `settlementMode` | `SettlementMode` | no |  | `providerSplit`, `platformSettled` | How the SELLER'S SHARE of a marketplace sale is settled (pairs with the billing-model choice - reseller pairs with platformSettled). `providerSplit` (and null |
| `sellerAccountProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Property on this object that holds the connected sub-merchant account id (provider-side). |
| `amountProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Property holding the total marketplace transaction amount. |
| `applicationFeeProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Optional property holding the platform fee amount retained by the marketplace operator. |
| `currencyProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Property holding the currency. |
| `transferGroupProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Optional property holding a transfer group identifier — used by some providers (e.g. Stripe) to group related transfers for reporting. |
| `payoutGate` | [`PayoutGateConfig`](./PayoutGateConfig.brief.md) | no |  |  | Optional invoice-gate for payouts (the Turkish marketplace mutabakat flow). |
| `lifecycleHooks` | [`LifecycleHook`](./LifecycleHook.brief.md)[] | no |  |  | Designer-authored MScript handlers fired on marketplace lifecycle events (afterPayoutPaid, afterPayoutFailed, afterPayoutHeld, afterKycUpdated, etc.). |
| `allowedSellerTypes` | `String`[] | no |  |  | PROJECT POLICY (docs/ADR-billing-model-reseller-intermediary.md §4): the seller legal forms this platform admits to sub-merchant onboarding, written |
| `sellerOnboarding` | [`SellerOnboardingConfig`](./SellerOnboardingConfig.brief.md) | no |  |  | Optional role-to-property map that lets the FRAMEWORK PROVISION the seller's connected sub-merchant account (level 2) instead of a designer hand-pasting |
| `settlementRelease` | [`SettlementReleaseConfig`](./SettlementReleaseConfig.brief.md) | no |  |  | Optional settlement-RELEASE timing for a providerSplit marketplace object: WHEN the seller's split share of each captured sale is released to the seller. |
| `sellerAccountObject` | [`LocalDataObjectName`](./LocalDataObjectName.brief.md) | no |  |  | Optional: the name of ANOTHER data object of this same service that carries its own marketplace block and onboards the sellers (its sellerOnboarding, its |
| `settlementGroupProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Optional, settlementMode platformSettled only: a property of THIS (order) object whose value scopes the settlement instructions. |
| `settlementEligibleAfterProperty` | [`PropRefer`](./PropRefer.brief.md) | no |  |  | Optional, settlementMode platformSettled only: a date property of THIS (order) object that gates WHEN a sale's earnings may be settled - an earnings entry |
| `settlementGate` | [`SettlementGateConfig`](./SettlementGateConfig.brief.md) | no |  |  | Optional invoice gate on the APPROVE step of platformSettled settlement instructions (the reseller mutabakat step: the platform pays the seller only against |

## Constraints

`INVALID_ENUM_VALUE`, `INVALID_CODE_NAME_FORMAT`, `INVALID_PROP_REFER_FORMAT`, `INVALID_LOCAL_DATA_OBJECT_NAME_FORMAT`, `DUPLICATE_ASSET_NAME`, `PAYOUT_GATE_INBOUND_POLL_SUPPRESSED`, `PAYOUT_GATE_INVALID_TOLERANCE`, `PAYOUT_GATE_NO_INBOUND_CAPABLE_PROVIDER`, `PAYOUT_GATE_WITHOUT_FISCAL_PROVIDERS`, `PAYOUT_GATE_WITHOUT_FISCALIZED_OBJECT`, `SETTLEMENT_ELIGIBLE_AFTER_NOT_DATE`, `SETTLEMENT_GATE_INBOUND_POLL_SUPPRESSED`, `SETTLEMENT_GATE_INVALID_TOLERANCE`, `SETTLEMENT_GATE_LANGUAGE_UNSUPPORTED`, `SETTLEMENT_GATE_NO_INBOUND_CAPABLE_PROVIDER`, `SETTLEMENT_GATE_WITHOUT_FISCAL_PROVIDERS`, `SETTLEMENT_GATE_WITHOUT_FISCALIZED_OBJECT`, `SETTLEMENT_GATE_WITHOUT_PLATFORM_SETTLED`, `SETTLEMENT_GROUPING_LANGUAGE_UNSUPPORTED`, `SETTLEMENT_INSTRUCTION_SCOPE_WITHOUT_PLATFORM_SETTLED`, `SETTLEMENT_PLATFORM_SETTLED_WITH_PROVIDER_SPLIT_MACHINERY`, `SETTLEMENT_PLATFORM_SETTLED_WITHOUT_SELLER_BINDING`

Messages and fixes: the full page.
