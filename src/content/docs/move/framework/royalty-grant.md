---
title: Royalty Grant
description: Pay a recipient part of a stake’s royalties in one currency.
---

A grant locks a [royalty stake](/move/framework/royalty-pool/) in one pool. For example, allocate 2,500 basis points of its earnings until a studio recovers 100 USDC. A 40 USDC sweep pays the studio 10 USDC and the owner 30 USDC.

## Set terms

Use `new_terms` with 1–10,000 basis points. Set a positive repayment limit in currency base units, a positive duration in milliseconds, or both. If you set both, the first condition reached ends the grant. Without a time limit, repayment can take indefinitely.

## Create and activate

1. Unregister the stake from every pool first. `new` registers it in the selected pool and returns a pending grant and owner cap. Share the grant. The stake earns only in this currency while locked.
2. The owner cap can cancel while pending and recover the stake. Otherwise, call `sweep` to send pending earnings to the owner. The recipient calls `activate` in the same transaction to start the term and receive the recipient cap. Activation fails with unswept earnings.
3. Use `new_active` only when both sides already agree, as in a [royalty advance](/move/framework/royalty-advance/). It starts immediately and returns both caps without checking the recipient’s signature.

## Sweep and close

Anyone can sweep a shared grant. The contract carries fractional basis-point amounts across sweeps and caps repayment at the outstanding amount. A sweep at or after expiry still splits accumulated earnings before marking an active grant ended. Sweep promptly around the deadline. Later sweeps pay the owner.

- **Owner cap.** Change the owner payout address, cancel a pending grant, or reclaim the stake once the grant ends or expires. `reclaim` runs a final sweep and returns a registered stake to the caller.
- **Recipient cap.** Change the recipient address or waive the remaining entitlement. Destroying this cap gives up those controls. Payments to the stored recipient continue.
- **Buyout.** Anyone can pay the exact remaining repayment value on an active, unexpired grant with a repayment limit. Sweep first if you intend to include accrued royalties in repayment.

Payout addresses and cap ownership are independent. Changing the address redirects the next payment, including unswept earnings.

## Check activation conditions

```move
public fun activate<Currency>(
    self: &mut RoyaltyGrant<Currency>,
    pool: &mut RoyaltyPool<Currency>,
    root: &AccumulatorRoot,
    ctx: &mut TxContext,
): RoyaltyGrantRecipientCap {
    assert!(object::id(pool) == self.pool_id, EWrongPool);
    assert!(self.is_pending(), ENotPending);
    assert!(ctx.sender() == self.recipient, ENotRecipient);
    pool.settle(root);
    assert!(pool.pending_royalties(&self.stake) == 0, EPendingRoyalties);
    self.start()
}
```

## Move reference

### `royalty_grant::royalty_grant`

| Call | Returns |
| --- | --- |
| `new<Currency>(pool: &mut RoyaltyPool<Currency>, mut stake: RoyaltyPoolStake, owner: address, recipient: address, terms: RoyaltyGrantTerms, root: &AccumulatorRoot, ctx: &mut TxContext): (RoyaltyGrant<Currency>, RoyaltyGrantOwnerCap)` | `()` |
| `new_active<Currency>(pool: &mut RoyaltyPool<Currency>, stake: RoyaltyPoolStake, owner: address, recipient: address, terms: RoyaltyGrantTerms, root: &AccumulatorRoot, ctx: &mut TxContext): (RoyaltyGrant<Currency>, RoyaltyGrantOwnerCap, RoyaltyGrantRecipientCap)` | `()` |
| `activate<Currency>(self: &mut RoyaltyGrant<Currency>, pool: &mut RoyaltyPool<Currency>, root: &AccumulatorRoot, ctx: &mut TxContext)` | `RoyaltyGrantRecipientCap` |
| `share<Currency>(self: RoyaltyGrant<Currency>)` | `()` |
| `sweep<Currency>(self: &mut RoyaltyGrant<Currency>, pool: &mut RoyaltyPool<Currency>, root: &AccumulatorRoot)` | `u64` |
| `buyout<Currency>(self: &mut RoyaltyGrant<Currency>, payment: Balance<Currency>)` | `()` |
| `destroy_recipient_cap(cap: RoyaltyGrantRecipientCap)` | `()` |
| `new_terms(recipient_share: BPS, repayment_value: Option<u64>, duration_ms: Option<u64>)` | `RoyaltyGrantTerms` |
| `pool_id<Currency>(self: &RoyaltyGrant<Currency>)` | `ID` |
| `stake<Currency>(self: &RoyaltyGrant<Currency>)` | `&RoyaltyPoolStake` |
| `owner<Currency>(self: &RoyaltyGrant<Currency>)` | `address` |
| `recipient<Currency>(self: &RoyaltyGrant<Currency>)` | `address` |
| `recipient_share<Currency>(self: &RoyaltyGrant<Currency>)` | `BPS` |
| `repayment_value<Currency>(self: &RoyaltyGrant<Currency>)` | `Option<u64>` |
| `repaid_value<Currency>(self: &RoyaltyGrant<Currency>)` | `u64` |
| `remaining_value<Currency>(self: &RoyaltyGrant<Currency>)` | `Option<u64>` |
| `duration_ms<Currency>(self: &RoyaltyGrant<Currency>)` | `Option<u64>` |
| `state<Currency>(self: &RoyaltyGrant<Currency>)` | `&GrantState` |
| `is_pending<Currency>(self: &RoyaltyGrant<Currency>)` | `bool` |
| `is_active<Currency>(self: &RoyaltyGrant<Currency>)` | `bool` |
| `is_ended<Currency>(self: &RoyaltyGrant<Currency>)` | `bool` |
| `activated_at_ms<Currency>(self: &RoyaltyGrant<Currency>)` | `Option<u64>` |
| `ends_at_ms<Currency>(self: &RoyaltyGrant<Currency>)` | `Option<u64>` |
| `ended_at_ms<Currency>(self: &RoyaltyGrant<Currency>)` | `Option<u64>` |
| `is_reclaimable<Currency>(self: &RoyaltyGrant<Currency>)` | `bool` |
| `derive_owner_cap_address<Currency>(self: &RoyaltyGrant<Currency>)` | `address` |
| `derive_recipient_cap_address<Currency>(self: &RoyaltyGrant<Currency>)` | `address` |
| `royalty_grant_owner_cap_grant_id(cap: &RoyaltyGrantOwnerCap)` | `ID` |
| `royalty_grant_recipient_cap_grant_id(cap: &RoyaltyGrantRecipientCap)` | `ID` |
| `royalty_grant_terms_recipient_share(terms: &RoyaltyGrantTerms)` | `BPS` |
| `royalty_grant_terms_repayment_value(terms: &RoyaltyGrantTerms)` | `Option<u64>` |
| `royalty_grant_terms_duration_ms(terms: &RoyaltyGrantTerms)` | `Option<u64>` |
| `cancel<Currency>(self: RoyaltyGrant<Currency>, cap: RoyaltyGrantOwnerCap)` | `RoyaltyPoolStake` |
| `reclaim<Currency>(mut self: RoyaltyGrant<Currency>, cap: RoyaltyGrantOwnerCap, pool: &mut RoyaltyPool<Currency>, root: &AccumulatorRoot)` | `RoyaltyPoolStake` |
| `waive<Currency>(self: &mut RoyaltyGrant<Currency>, cap: &RoyaltyGrantRecipientCap)` | `()` |
| `set_owner<Currency>(self: &mut RoyaltyGrant<Currency>, cap: &RoyaltyGrantOwnerCap, owner: address)` | `()` |
| `set_recipient<Currency>(self: &mut RoyaltyGrant<Currency>, cap: &RoyaltyGrantRecipientCap, recipient: address)` | `()` |

| Event | Fields |
| --- | --- |
| `RoyaltyGrantCreatedEvent<phantom Currency>` | `grant_id: ID, stake_id: ID, pool_id: ID, shares: u64, owner: address, recipient: address, recipient_share_bps: u16, repayment_value: Option<u64>, duration_ms: Option<u64>` |
| `RoyaltyGrantActivatedEvent` | `grant_id: ID, recipient: address, activated_at_ms: u64, ends_at_ms: Option<u64>` |
| `RoyaltyGrantSweptEvent<phantom Currency>` | `grant_id: ID, pool_id: ID, recipient: address, recipient_value: u64, owner: address, owner_value: u64, repaid_value: u64` |
| `RoyaltyGrantBoughtOutEvent` | `grant_id: ID, recipient: address, value: u64` |
| `RoyaltyGrantCancelledEvent` | `grant_id: ID, stake_id: ID` |
| `RoyaltyGrantReclaimedEvent` | `grant_id: ID, stake_id: ID` |
| `RoyaltyGrantEndedEvent` | `grant_id: ID, ended_at_ms: u64` |
| `RoyaltyGrantWaivedEvent` | `grant_id: ID, ended_at_ms: u64` |
| `RoyaltyGrantOwnerSetEvent` | `grant_id: ID, owner: address` |
| `RoyaltyGrantRecipientSetEvent` | `grant_id: ID, recipient: address` |

**Abort codes**

`0` EZeroRecipientShare · `1` EZeroRepaymentValue · `2` EZeroDuration · `3` ENoTerms · `4` EStakeRegistered · `5` EUnauthorized · `6` ENotReclaimable · `7` ENoRepaymentValue · `8` EWrongBuyout · `9` EAlreadyReclaimable · `10` ENotPending · `11` ENotActive · `12` ENotRecipient · `13` EPendingRoyalties · `14` EWrongPool

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0x7126c9dd7b97bc90e2250bdaee5e3c98a3e400ca0a1f9c0f1a2c31adc8a62fb2/contracts) `0x7126c9dd7b97bc90e2250bdaee5e3c98a3e400ca0a1f9c0f1a2c31adc8a62fb2`
- [Testnet](https://suiscan.xyz/testnet/object/0x272bf7e3b3ec21fcf25374f1331c4206f85c9e4d215d99332ce8b22d20b958ad/contracts) `0x272bf7e3b3ec21fcf25374f1331c4206f85c9e4d215d99332ce8b22d20b958ad`

[Check network compatibility](/move/framework/#compatibility-and-deployments) · [Source](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/royalty_grant/sources) · [Tests](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/royalty_grant/tests)

Contract excerpts and API definitions from `misofm/framework` at `5d82a66a91c61ed953dff823883fbcb43ba7e196`. © Miso Labs, Inc. [FSL-1.1-ALv2](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/LICENSE.md)
