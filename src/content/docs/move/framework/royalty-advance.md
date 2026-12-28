---
title: Royalty Advance
description: Exchange an upfront payment for an active royalty grant in one transaction.
---

A provider deposits a balance and offers it in return for a [royalty grant](/move/framework/royalty-grant/). Acceptance sends the payment to the named owner and activates the grant atomically. Future earnings depend on actual deposits.

## Make an offer

Call `new` with a positive payment, the exact number of stake units, the target pool, payout addresses, grant terms, and a future expiration in Unix milliseconds. Share the offer and retain the provider cap. The offer deadline is separate from the grant duration.

## Accept or recover funds

- **Accept.** Before expiry, pass the matching pool and an unregistered stake of the exact size to `accept`. Verify the owner address first. Whoever supplies the stake receives the owner cap. Payment goes to the address on the offer. The provider receives the recipient cap. Share the active grant.
- **Cancel.** The provider cap holder can cancel the open offer. At or after the deadline anyone can call `cancel_expired`. Both paths refund the recorded provider.
- **Clean up.** Destroy the remaining provider cap after acceptance or public expiry cancellation. Destroying it early removes the ability to cancel before expiry.

## Refund an expired offer

```move
public fun cancel_expired<Currency>(self: RoyaltyAdvanceOffer<Currency>) {
    assert!(clock::borrow().timestamp_ms() >= self.expires_at_ms, ENotExpired);
    let RoyaltyAdvanceOffer { id, payment, provider, .. } = self;
    refund_and_delete(id, payment, provider);
}
```

## Move reference

### `royalty_advance::royalty_advance`

| Call | Returns |
| --- | --- |
| `new<Currency>(pool: &RoyaltyPool<Currency>, payment: Balance<Currency>, provider: address, owner: address, shares: u64, terms: RoyaltyGrantTerms, expires_at_ms: u64, ctx: &mut TxContext): (RoyaltyAdvanceOffer<Currency>, RoyaltyAdvanceOfferProviderCap)` | `()` |
| `share<Currency>(self: RoyaltyAdvanceOffer<Currency>)` | `()` |
| `accept<Currency>(self: RoyaltyAdvanceOffer<Currency>, pool: &mut RoyaltyPool<Currency>, stake: RoyaltyPoolStake, root: &AccumulatorRoot, ctx: &mut TxContext): (RoyaltyGrant<Currency>, RoyaltyGrantOwnerCap)` | `()` |
| `cancel_expired<Currency>(self: RoyaltyAdvanceOffer<Currency>)` | `()` |
| `destroy_provider_cap(cap: RoyaltyAdvanceOfferProviderCap)` | `()` |
| `pool_id<Currency>(self: &RoyaltyAdvanceOffer<Currency>)` | `ID` |
| `provider<Currency>(self: &RoyaltyAdvanceOffer<Currency>)` | `address` |
| `owner<Currency>(self: &RoyaltyAdvanceOffer<Currency>)` | `address` |
| `payment_value<Currency>(self: &RoyaltyAdvanceOffer<Currency>)` | `u64` |
| `shares<Currency>(self: &RoyaltyAdvanceOffer<Currency>)` | `u64` |
| `terms<Currency>(self: &RoyaltyAdvanceOffer<Currency>)` | `RoyaltyGrantTerms` |
| `expires_at_ms<Currency>(self: &RoyaltyAdvanceOffer<Currency>)` | `u64` |
| `derive_provider_cap_address<Currency>(self: &RoyaltyAdvanceOffer<Currency>)` | `address` |
| `royalty_advance_offer_provider_cap_offer_id(cap: &RoyaltyAdvanceOfferProviderCap)` | `ID` |
| `cancel<Currency>(self: RoyaltyAdvanceOffer<Currency>, cap: RoyaltyAdvanceOfferProviderCap)` | `()` |

| Event | Fields |
| --- | --- |
| `RoyaltyAdvanceOfferCreatedEvent<phantom Currency>` | `offer_id: ID, pool_id: ID, provider: address, owner: address, value: u64, shares: u64, recipient_share_bps: u16, repayment_value: Option<u64>, duration_ms: Option<u64>, expires_at_ms: u64` |
| `RoyaltyAdvanceOfferAcceptedEvent` | `offer_id: ID, grant_id: ID, provider: address, owner: address, value: u64` |
| `RoyaltyAdvanceOfferCancelledEvent` | `offer_id: ID, provider: address, value: u64` |

**Abort codes**

`0` EZeroPayment · `1` EZeroShares · `2` EExpired · `3` EWrongShares · `4` ENotExpired · `5` EUnauthorized · `6` EWrongPool

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0x87b342bfc050cdd267d9f3f7f2e2e7294db153d4a62837c80d39276552a8a6d5/contracts) `0x87b342bfc050cdd267d9f3f7f2e2e7294db153d4a62837c80d39276552a8a6d5`
- [Testnet](https://suiscan.xyz/testnet/object/0xe556ea087a9286b753351a620279871da4c3d412adbce09450d4838f26db4903/contracts) `0xe556ea087a9286b753351a620279871da4c3d412adbce09450d4838f26db4903`

[Check network compatibility](/move/framework/#compatibility-and-deployments) · [Source](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/royalty_advance/sources) · [Tests](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/royalty_advance/tests)

Contract excerpts and API definitions from `misofm/framework` at `5d82a66a91c61ed953dff823883fbcb43ba7e196`. © Miso Labs, Inc. [FSL-1.1-ALv2](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/LICENSE.md)
