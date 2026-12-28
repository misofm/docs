---
title: Record Audience Seal
description: Limit decryption to holders of selected releases, editions, or copy numbers.
---

Create and share an audience, then keep its admin capability. Add up to 1,000 release rules with `set_rule`. Each release has one rule. Setting it again replaces the old bounds.

For example, select edition 1 with both edition bounds set to 1. Select its first 25 copies with number bounds 1 and 25. Bounds are inclusive. Leave a bound empty for an open range. Test the rule with `admits`.

Encode the audience address and a `u256` nonce for Seal. `seal_approve` requires a matching rule and the sender’s [current-epoch Record claim](/move/framework/record-access/). Remove a release’s rule to stop admitting it.

## Check the range bounds

```move
public fun new_rule(
    edition_min: Option<u16>,
    edition_max: Option<u16>,
    number_min: Option<u32>,
    number_max: Option<u32>,
): RecordAudienceRule {
    assert!(ordered!(edition_min, edition_max), EInvalidRange);
    assert!(ordered!(number_min, number_max), EInvalidRange);
    RecordAudienceRule { edition_min, edition_max, number_min, number_max }
}
```

## Move reference

### `record_audience_seal::record_audience`

| Call | Returns |
| --- | --- |
| `new(ctx: &mut TxContext): (RecordAudience, RecordAudienceAdminCap)` | `()` |
| `share(self: RecordAudience)` | `()` |
| `new_rule(edition_min: Option<u16>, edition_max: Option<u16>, number_min: Option<u32>, number_max: Option<u32>)` | `RecordAudienceRule` |
| `rule_count(self: &RecordAudience)` | `u64` |
| `has_rule(self: &RecordAudience, release_id: ID)` | `bool` |
| `rule(self: &RecordAudience, release_id: ID)` | `RecordAudienceRule` |
| `admits(self: &RecordAudience, release_id: ID, edition: u16, number: u32)` | `bool` |
| `max_rules()` | `u64` |
| `record_audience_admin_cap_audience_id(cap: &RecordAudienceAdminCap)` | `ID` |
| `record_audience_rule_edition_min(rule: &RecordAudienceRule)` | `Option<u16>` |
| `record_audience_rule_edition_max(rule: &RecordAudienceRule)` | `Option<u16>` |
| `record_audience_rule_number_min(rule: &RecordAudienceRule)` | `Option<u32>` |
| `record_audience_rule_number_max(rule: &RecordAudienceRule)` | `Option<u32>` |
| `set_rule(self: &mut RecordAudience, cap: &RecordAudienceAdminCap, release_id: ID, rule: RecordAudienceRule)` | `()` |
| `remove_rule(self: &mut RecordAudience, cap: &RecordAudienceAdminCap, release_id: ID)` | `()` |

| Event | Fields |
| --- | --- |
| `RecordAudienceCreatedEvent` | `audience_id: ID, admin_cap_id: ID` |
| `RecordAudienceRuleSetEvent` | `audience_id: ID, release_id: ID, rule: RecordAudienceRule` |
| `RecordAudienceRuleRemovedEvent` | `audience_id: ID, release_id: ID` |

**Abort codes**

`0` EUnauthorized · `1` ETooManyRules · `2` EInvalidRange · `3` ERuleNotFound

### `record_audience_seal::seal`

| Call | Returns |
| --- | --- |
| `entry seal_approve(id: vector<u8>, audience: &RecordAudience, access: &RecordAccess, ctx: &TxContext)` | `()` |

**Abort codes**

`0` EWrongAudience · `1` ENotOwner · `2` ENoMatchingRule · `3` EAccessExpired

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0x022a937c0edd708e7e4ceeec6b0a2f716c48f80371ebbed072b10297ae436a42/contracts) `0x022a937c0edd708e7e4ceeec6b0a2f716c48f80371ebbed072b10297ae436a42`
- [Testnet](https://suiscan.xyz/testnet/object/0x209629bf2074eaa4f355766e9d122cc5ee818420571b12da61bd22298507afd9/contracts) `0x209629bf2074eaa4f355766e9d122cc5ee818420571b12da61bd22298507afd9`

[Check network compatibility](/move/framework/#compatibility-and-deployments) · [Source](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/record_audience_seal/sources) · [Tests](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/record_audience_seal/tests)

Contract excerpts and API definitions from `misofm/framework` at `5d82a66a91c61ed953dff823883fbcb43ba7e196`. © Miso Labs, Inc. [FSL-1.1-ALv2](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/LICENSE.md)
