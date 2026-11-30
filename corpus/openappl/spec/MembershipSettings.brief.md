# MembershipSettings (brief)

**Level:** `section` · **Family:** [ObjectSettings](../ontology/families.md#objectsettings) (domain `DataObject`)

Full page: [MembershipSettings.md](./MembershipSettings.md) · Ontology: [MembershipSettings in Part 1](../ontology/MembershipSettings.md)

Configuration settings for membership-based access control of a data object.

### Runtime helpers callable from your code

| Helper | How your code reaches it | What it does | Languages |
| --- | --- | --- | --- |
| `doCheckMembership` | `this.doCheckMembership(...)` in MScript slots and action bodies | `this.doCheckMembership(dataObjectName, objectKey, userKey, requiredRoles)` resolves whether | nodejs |
| `getMembershipOf<Object>` | `this.getMembershipOf<Object>(...)` in MScript slots and action bodies | Generated per object with `membershipSettings.hasMembership` | nodejs |
| `collectMembershipOf<Object>` | `this.collectMembershipOf<Object>(...)` in MScript slots and action bodies | Generated per object with `membershipSettings.hasMembership` | nodejs |

## Properties

| Name | Type | Required | Default | Allowed values | Description |
| --- | --- | --- | --- | --- | --- |
| `hasMembership` | `Boolean` | no | `false` |  | Indicates whether this data object uses an external membership object to manage access rights. |
| `configuration` | [`MembershipSettingsConfig`](./MembershipSettingsConfig.brief.md) | no | `null` |  | The configuration object for membership settings. |

## Constraints

No rule beyond the property types is attributed to this pattern.
