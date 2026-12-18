---
title: Recording Revenue Share
description: Allocate part of a recording’s shares to its composition.
---

A recording can direct a permanent share of its issuance to its underlying song. The recording’s composition ID alone creates no revenue split. This arrangement records an economic transfer. Obtain any required permission to use the work separately.

## Agree on a rate

1. The composition admin creates and shares terms with `new_terms` and `share_terms`. Rates use basis points (BPS). Zero is invalid.
2. The recording admin reads the rate and splits that exact amount from the [recording issuance](/move/framework/recording-share/). At 2,000 BPS, supply 20 million of the 100 million shares.
3. Pass both the agreed rate and shares to `new`. A changed rate aborts with `EWrongRate`. Check the new terms with the user before trying again. The derived object can be created only once per recording.
4. Share the result. Later rate updates apply to future agreements.

## Forward earnings

For each currency, create the composition and recording pools, then call `register`. Anyone can `sweep` the stake’s claim to the composition’s pool address. [Settle the composition pool](/move/framework/royalty-pool/#settle-and-claim) to distribute it.

The composition admin can `withdraw` the stake, for example during migration. This removes it from the revenue share object and leaves existing pool registrations on the stake. Check that `stake` contains a value before trying to sweep again.

## Register the recording stake

```move
public fun register<Currency>(
    self: &mut RecordingRevenueShare,
    recording_pool: &mut RoyaltyPool<Currency>,
    composition_pool: &RoyaltyPool<Currency>,
    root: &AccumulatorRoot,
) {
    assert!(composition_pool.work_id() == self.composition_id, EWrongPool);
    assert!(self.stake.is_some(), ENoStake);
    recording_pool.register_stake(self.stake.borrow_mut(), root)
}
```

## Move reference

### `recording_revenue_share::recording_revenue_share`

| Call | Returns |
| --- | --- |
| `share(self: RecordingRevenueShare)` | `()` |
| `register<Currency>(self: &mut RecordingRevenueShare, recording_pool: &mut RoyaltyPool<Currency>, composition_pool: &RoyaltyPool<Currency>, root: &AccumulatorRoot)` | `()` |
| `sweep<Currency>(self: &mut RecordingRevenueShare, composition: &Composition, recording_pool: &mut RoyaltyPool<Currency>, root: &AccumulatorRoot)` | `u64` |
| `share_terms(terms: RecordingRevenueShareTerms)` | `()` |
| `derive_address(recording: &Recording)` | `address` |
| `recording_id(self: &RecordingRevenueShare)` | `ID` |
| `composition_id(self: &RecordingRevenueShare)` | `ID` |
| `stake(self: &RecordingRevenueShare)` | `&Option<RoyaltyPoolStake>` |
| `has_revenue_share(recording: &Recording)` | `bool` |
| `derive_terms_address(composition: &Composition)` | `address` |
| `recording_revenue_share_terms_rate(terms: &RecordingRevenueShareTerms)` | `BPS` |
| `recording_revenue_share_terms_composition_id(terms: &RecordingRevenueShareTerms)` | `ID` |
| `has_terms(composition: &Composition)` | `bool` |
| `recording_revenue_share_terms_has_recording(terms: &RecordingRevenueShareTerms, recording_id: ID)` | `bool` |
| `new(terms: &mut RecordingRevenueShareTerms, recording: &mut Recording, cap: &RecordingAdminCap, issuance: &Issuance, shares: Share, rate: BPS, ctx: &mut TxContext)` | `RecordingRevenueShare` |
| `withdraw(self: &mut RecordingRevenueShare, cap: &CompositionAdminCap)` | `RoyaltyPoolStake` |
| `new_terms(composition: &mut Composition, cap: &CompositionAdminCap, rate: BPS)` | `RecordingRevenueShareTerms` |
| `set_rate(terms: &mut RecordingRevenueShareTerms, cap: &CompositionAdminCap, rate: BPS)` | `()` |

| Event | Fields |
| --- | --- |
| `RecordingRevenueShareCreatedEvent` | `revenue_share_id: ID, recording_id: ID, composition_id: ID, rate_bps: u16, shares: u64, stake_id: ID` |
| `RecordingRevenueShareSweptEvent<phantom Currency>` | `recording_id: ID, composition_id: ID, stake_id: ID, value: u64` |
| `RecordingRevenueShareStakeWithdrawnEvent` | `recording_id: ID, composition_id: ID, stake_id: ID` |
| `RecordingRevenueShareTermsCreatedEvent` | `terms_id: ID, composition_id: ID, rate_bps: u16` |
| `RecordingRevenueShareTermsRateSetEvent` | `terms_id: ID, composition_id: ID, rate_bps: u16` |

**Abort codes**

`0` EWrongTerms · `1` EWrongShares · `2` ENoStake · `3` EWrongIssuance · `4` EWrongComposition · `5` EWrongRate · `6` EZeroRate · `7` EUnauthorized · `8` EWrongPool

## Package IDs

- [Mainnet](https://suiscan.xyz/mainnet/object/0x4e8df884fa7a14d80a498c1523a622a5716101179e1bdba2e20a3c0273d48186/contracts) `0x4e8df884fa7a14d80a498c1523a622a5716101179e1bdba2e20a3c0273d48186`
- [Testnet](https://suiscan.xyz/testnet/object/0xcc5018ab233d300f1ac03eb770a058f8abe8526ba4343e0a2109e2d048270070/contracts) `0xcc5018ab233d300f1ac03eb770a058f8abe8526ba4343e0a2109e2d048270070`

[Check network compatibility](/move/framework/#compatibility-and-deployments) · [Source](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/recording_revenue_share/sources) · [Tests](https://github.com/misofm/framework/tree/5d82a66a91c61ed953dff823883fbcb43ba7e196/recording_revenue_share/tests)

Contract excerpts and API definitions from `misofm/framework` at `5d82a66a91c61ed953dff823883fbcb43ba7e196`. © Miso Labs, Inc. [FSL-1.1-ALv2](https://github.com/misofm/framework/blob/5d82a66a91c61ed953dff823883fbcb43ba7e196/LICENSE.md)
