---
title: Royalty Pool
description: Register shares and claim a work’s royalties in one currency.
---

Each pool binds one work’s issuance to one payout currency. For example, USDC revenue from a master goes into its recording pool. The song and the master have separate pools even if they share the same owners.

## Register a stake

1. Use `new_for_recording` or `new_for_composition` with the matching admin cap and canonical issuance. Share the resulting pool. Each work has one derived pool address per currency.
2. Pass a positive holding to `royalty_pool_stake::new`. Keep the returned stake. Its shares stay locked until you destroy it.
3. Register the stake once per pool with `register_stake`. One stake can participate in several currencies for the same issuance. Pass the immutable Sui `AccumulatorRoot` at `0xacc` where required.

## Calculate a payout

A deposit of 100 USDC divided across 80 million registered shares pays 12.50 USDC to a stake of 10 million, before any carried fractional credit. With all 100 million shares registered, the same stake earns 10 USDC. Only registered shares enter the denominator.

The pool tracks a cumulative index scaled by `10^18`. It adds `floor((deposit × 10^18 + remainder) / registered units)` to the index. A stake’s pending amount is `floor((stake units × index − debt) / 10^18)`. The pool carries division remainders and claims preserve fractional credit. Registration settles the pool first and sets the starting debt at the current index. Small remainders can cross changes in participation.

## Settle and claim

- `deposit` adds a balance directly. A pool without registered shares rejects a positive deposit. A zero balance is consumed without changing the index.
- Funds sent to the pool address accumulate separately. Anyone can call `settle` to distribute settled funds when there are stakes. A second settlement in the same millisecond returns zero. If no stakes are registered, the balance remains at the address. For `Coin<Currency>` objects sent to that address, call `receive_coins` first. A conversion alone doesn’t advance the royalty index.
- `pending_royalties` reads the indexed amount. It excludes funds still waiting at the address. Use `claim_royalties` with the stake and handle the returned `Balance<Currency>`.
- `unregister_stake` returns the remaining claim and ends participation in that pool. Any fractional credit from this registration goes back to the pool remainder. Unregister everywhere before `destroy` returns the shares. Transfer a stake only if the recipient should also control its claims.

## Deposit a balance

```move
public fun deposit<Currency>(self: &mut RoyaltyPool<Currency>, balance: Balance<Currency>) {
    let value = balance.value();
    if (value == 0) {
        balance.destroy_zero();
        return
    };
    assert!(self.staked_shares > 0, ENoStakedShares);
    self.fold(balance);
}
```

## Move reference

### `royalty_pool::royalty_pool`

| Call | Returns |
| --- | --- |
| `share<Currency>(self: RoyaltyPool<Currency>)` | `()` |
| `deposit<Currency>(self: &mut RoyaltyPool<Currency>, balance: Balance<Currency>)` | `()` |
| `settle<Currency>(self: &mut RoyaltyPool<Currency>, root: &AccumulatorRoot)` | `u64` |
| `receive_coins<Currency>(self: &mut RoyaltyPool<Currency>, coins: vector<Receiving<Coin<Currency>>>)` | `u64` |
| `register_stake<Currency>(self: &mut RoyaltyPool<Currency>, stake: &mut RoyaltyPoolStake, root: &AccumulatorRoot)` | `()` |
| `unregister_stake<Currency>(self: &mut RoyaltyPool<Currency>, stake: &mut RoyaltyPoolStake, root: &AccumulatorRoot)` | `Balance<Currency>` |
| `claim_royalties<Currency>(self: &mut RoyaltyPool<Currency>, stake: &mut RoyaltyPoolStake)` | `Balance<Currency>` |
| `pending_royalties<Currency>(self: &RoyaltyPool<Currency>, stake: &RoyaltyPoolStake)` | `u64` |
| `work_id<Currency>(self: &RoyaltyPool<Currency>)` | `ID` |
| `issuance_id<Currency>(self: &RoyaltyPool<Currency>)` | `ID` |
| `staked_shares<Currency>(self: &RoyaltyPool<Currency>)` | `u64` |
| `balance_value<Currency>(self: &RoyaltyPool<Currency>)` | `u64` |
| `cumulative_royalty_per_share<Currency>(self: &RoyaltyPool<Currency>)` | `u256` |
| `last_settled_at_ms<Currency>(self: &RoyaltyPool<Currency>)` | `u64` |
| `derive_recording_pool_address<Currency>(recording: &Recording)` | `address` |
| `derive_composition_pool_address<Currency>(composition: &Composition)` | `address` |
| `derive_release_recording_pool_addresses<Currency>(release: &Release)` | `vector<address>` |
| `new_for_recording<Currency>(recording: &mut Recording, cap: &RecordingAdminCap, issuance: &Issuance)` | `RoyaltyPool<Currency>` |
| `new_for_composition<Currency>(composition: &mut Composition, cap: &CompositionAdminCap, issuance: &Issuance)` | `RoyaltyPool<Currency>` |

| Event | Fields |
| --- | --- |
| `RoyaltyPoolCreatedEvent<phantom Currency>` | `pool_id: ID, work_id: ID, issuance_id: ID` |
| `RoyaltyPoolStakeRegisteredEvent<phantom Currency>` | `pool_id: ID, stake_id: ID, shares: u64, staked_shares: u64` |
| `RoyaltyDepositedEvent<phantom Currency>` | `pool_id: ID, value: u64, balance: u64, cumulative_royalty_per_share: u256` |
| `RoyaltyClaimedEvent<phantom Currency>` | `pool_id: ID, stake_id: ID, value: u64, balance: u64` |
| `RoyaltyPoolStakeUnregisteredEvent<phantom Currency>` | `pool_id: ID, stake_id: ID, shares: u64, value: u64, balance: u64, staked_shares: u64` |

**Abort codes**

`0` ENoStakedShares · `1` EStakeAlreadyRegistered · `2` ERegistrationNotFound · `3` EWrongIssuance

### `royalty_pool::royalty_pool_stake`

| Call | Returns |
| --- | --- |
| `new(shares: Share, ctx: &mut TxContext)` | `RoyaltyPoolStake` |
| `destroy(self: RoyaltyPoolStake)` | `Share` |
| `issuance_id(self: &RoyaltyPoolStake)` | `ID` |
| `value(self: &RoyaltyPoolStake)` | `u64` |
| `has_registration(self: &RoyaltyPoolStake, pool_id: ID)` | `bool` |
| `pool_ids(self: &RoyaltyPoolStake)` | `vector<ID>` |

| Event | Fields |
| --- | --- |
| `RoyaltyPoolStakeCreatedEvent` | `stake_id: ID, issuance_id: ID, shares: u64` |
| `RoyaltyPoolStakeDestroyedEvent` | `stake_id: ID, issuance_id: ID, shares: u64` |

**Abort codes**

`0` EZeroShares · `1` EPoolsRegistered

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0xa0299233f3ce0aae2ecc8cdac0c8a0567296a36884b27014f60039e88a394b0d/contracts) `0xa0299233f3ce0aae2ecc8cdac0c8a0567296a36884b27014f60039e88a394b0d`
- [Testnet](https://suiscan.xyz/testnet/object/0xc5df8132f3b8ec3d57386bf84dc3236a9db1b40414168646e1d1a01c831ba837/contracts) `0xc5df8132f3b8ec3d57386bf84dc3236a9db1b40414168646e1d1a01c831ba837`

[Check network compatibility](/move/framework/#compatibility-and-deployments) · [Source](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/royalty_pool/sources) · [Tests](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/royalty_pool/tests)

Contract excerpts and API definitions from `misofm/framework` at `5d82a66a91c61ed953dff823883fbcb43ba7e196`. © Miso Labs, Inc. [FSL-1.1-ALv2](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/LICENSE.md)
